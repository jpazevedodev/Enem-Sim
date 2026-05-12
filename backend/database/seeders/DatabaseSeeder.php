<?php

namespace Database\Seeders;

use App\Models\Exam;
use App\Models\Question;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::create([
            'name' => 'Admin',
            'email' => 'admin@enem.com',
            'password' => 'password123',
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'Aluno Demo',
            'email' => 'aluno@enem.com',
            'password' => 'password123',
            'role' => 'aluno',
        ]);

        $questions = [];
        for ($i = 1; $i <= 10; $i++) {
            $questions[] = Question::create([
                'statement' => "Questão exemplo nº {$i}: qual o resultado de {$i} + {$i}?",
                'area' => ['linguagens', 'humanas', 'natureza', 'matematica'][($i - 1) % 4],
                'alternatives' => [
                    ['letter' => 'A', 'text' => (string)($i + $i - 2)],
                    ['letter' => 'B', 'text' => (string)($i + $i - 1)],
                    ['letter' => 'C', 'text' => (string)($i + $i)],
                    ['letter' => 'D', 'text' => (string)($i + $i + 1)],
                    ['letter' => 'E', 'text' => (string)($i + $i + 2)],
                ],
                'correct_alternative' => 'C',
                'year' => 2023,
            ]);
        }

        $exam = Exam::create([
            'title' => 'Simulado ENEM — Demo',
            'description' => 'Simulado de exemplo com 10 questões.',
            'created_by' => $admin->id,
        ]);

        foreach ($questions as $i => $q) {
            $exam->questions()->attach($q->id, ['position' => $i + 1]);
        }
    }
}
