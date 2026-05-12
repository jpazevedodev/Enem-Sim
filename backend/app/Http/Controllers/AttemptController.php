<?php

namespace App\Http\Controllers;

use App\Models\Attempt;
use App\Models\Exam;
use App\Models\Question;
use Illuminate\Http\Request;

class AttemptController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $query = Attempt::with(['exam:id,title', 'user:id,name,email'])->orderByDesc('id');
        if (! $user->isAdmin()) {
            $query->where('user_id', $user->id);
        }
        return $query->paginate(20);
    }

    public function start(Request $request, Exam $exam)
    {
        $attempt = Attempt::create([
            'user_id' => $request->user()->id,
            'exam_id' => $exam->id,
            'started_at' => now(),
            'total' => $exam->questions()->count(),
        ]);
        return $attempt;
    }

    public function answer(Request $request, Attempt $attempt)
    {
        abort_if($attempt->user_id !== $request->user()->id && !$request->user()->isAdmin(), 403);
        abort_if($attempt->finished_at, 422, 'Tentativa já finalizada.');

        $data = $request->validate([
            'question_id' => 'required|integer|exists:questions,id',
            'chosen_alternative' => 'required|string|size:1',
        ]);

        $question = Question::findOrFail($data['question_id']);
        $isCorrect = strtoupper($question->correct_alternative) === strtoupper($data['chosen_alternative']);

        $attempt->answers()->updateOrCreate(
            ['question_id' => $question->id],
            ['chosen_alternative' => strtoupper($data['chosen_alternative']), 'is_correct' => $isCorrect],
        );

        return ['is_correct' => $isCorrect];
    }

    public function finish(Request $request, Attempt $attempt)
    {
        abort_if($attempt->user_id !== $request->user()->id && !$request->user()->isAdmin(), 403);
        if ($attempt->finished_at) {
            return $attempt->load('answers');
        }

        $score = $attempt->answers()->where('is_correct', true)->count();
        $attempt->update(['finished_at' => now(), 'score' => $score]);

        return $attempt->load(['answers.question:id,statement,correct_alternative', 'exam:id,title']);
    }

    public function show(Request $request, Attempt $attempt)
    {
        abort_if($attempt->user_id !== $request->user()->id && !$request->user()->isAdmin(), 403);
        return $attempt->load(['answers.question:id,statement,correct_alternative', 'exam:id,title']);
    }
}
