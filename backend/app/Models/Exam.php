<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Exam extends Model
{
    protected $fillable = ['title', 'description', 'created_by'];

    public function questions()
    {
        return $this->belongsToMany(Question::class, 'exam_question')
            ->withPivot('position')
            ->orderBy('exam_question.position');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function attempts()
    {
        return $this->hasMany(Attempt::class);
    }
}
