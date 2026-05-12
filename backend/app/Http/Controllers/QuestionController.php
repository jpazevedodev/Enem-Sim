<?php

namespace App\Http\Controllers;

use App\Models\Question;
use Illuminate\Http\Request;

class QuestionController extends Controller
{
    public function index(Request $request)
    {
        return Question::query()
            ->when($request->area, fn($q, $a) => $q->where('area', $a))
            ->orderByDesc('id')
            ->paginate($request->integer('per_page', 20));
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        return Question::create($data);
    }

    public function show(Question $question)
    {
        return $question;
    }

    public function update(Request $request, Question $question)
    {
        $question->update($this->validated($request));
        return $question;
    }

    public function destroy(Question $question)
    {
        $question->delete();
        return response()->noContent();
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'statement' => 'required|string',
            'area' => 'required|in:linguagens,humanas,natureza,matematica',
            'alternatives' => 'required|array|min:2|max:5',
            'alternatives.*.letter' => 'required|string|size:1',
            'alternatives.*.text' => 'required|string',
            'correct_alternative' => 'required|string|size:1',
            'year' => 'nullable|integer|min:1998|max:2100',
        ]);
    }
}
