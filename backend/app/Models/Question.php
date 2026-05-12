<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    protected $fillable = ['statement', 'area', 'alternatives', 'correct_alternative', 'year'];
    protected $casts = ['alternatives' => 'array'];

    public function exams()
    {
        return $this->belongsToMany(Exam::class, 'exam_question')->withPivot('position');
    }
}
