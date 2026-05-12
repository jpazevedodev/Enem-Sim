<?php

namespace App\Http\Controllers;

use App\Models\Exam;
use Illuminate\Http\Request;

class ExamController extends Controller
{
    // Aluno e admin podem listar
    public function index()
    {
        return Exam::withCount('questions')->orderByDesc('id')->get();
    }

    public function show(Exam $exam)
    {
        return $exam->loadCount('questions');
    }

    /**
     * LAZY LOAD: retorna 1 questão por vez (ou per_page configurável).
     * GET /api/exams/{exam}/questions?page=1&per_page=1
     * NÃO retorna a alternativa correta — apenas o enunciado e as alternativas.
     */
    public function questions(Request $request, Exam $exam)
    {
        $perPage = $request->integer('per_page', 1);
        $paginator = $exam->questions()
            ->paginate($perPage)
            ->through(fn($q) => [
                'id' => $q->id,
                'statement' => $q->statement,
                'area' => $q->area,
                'alternatives' => $q->alternatives,
                'position' => $q->pivot->position,
            ]);
        return $paginator;
    }

    // ---- Admin only ----
    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'question_ids' => 'array',
            'question_ids.*' => 'integer|exists:questions,id',
        ]);

        $exam = Exam::create([
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'created_by' => $request->user()->id,
        ]);

        if (!empty($data['question_ids'])) {
            $sync = [];
            foreach ($data['question_ids'] as $i => $qid) {
                $sync[$qid] = ['position' => $i + 1];
            }
            $exam->questions()->sync($sync);
        }
        return $exam->load('questions');
    }

    public function update(Request $request, Exam $exam)
    {
        $data = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'question_ids' => 'sometimes|array',
            'question_ids.*' => 'integer|exists:questions,id',
        ]);

        $exam->update(collect($data)->only(['title', 'description'])->toArray());

        if (isset($data['question_ids'])) {
            $sync = [];
            foreach ($data['question_ids'] as $i => $qid) {
                $sync[$qid] = ['position' => $i + 1];
            }
            $exam->questions()->sync($sync);
        }
        return $exam->load('questions');
    }

    public function destroy(Exam $exam)
    {
        $exam->delete();
        return response()->noContent();
    }
}
