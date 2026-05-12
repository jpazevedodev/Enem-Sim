<?php

use App\Http\Controllers\AttemptController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ExamController;
use App\Http\Controllers\QuestionController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

// ---- Público ----
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// ---- Autenticado (admin + aluno) ----
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Provas — leitura liberada pra qualquer logado
    Route::get('/exams', [ExamController::class, 'index']);
    Route::get('/exams/{exam}', [ExamController::class, 'show']);
    Route::get('/exams/{exam}/questions', [ExamController::class, 'questions']); // LAZY LOAD

    // Tentativas
    Route::get('/attempts', [AttemptController::class, 'index']);
    Route::get('/attempts/{attempt}', [AttemptController::class, 'show']);
    Route::post('/exams/{exam}/start', [AttemptController::class, 'start']);
    Route::post('/attempts/{attempt}/answer', [AttemptController::class, 'answer']);
    Route::post('/attempts/{attempt}/finish', [AttemptController::class, 'finish']);

    // ---- Admin ----
    Route::middleware('admin')->group(function () {
        Route::apiResource('questions', QuestionController::class);
        Route::post('/exams', [ExamController::class, 'store']);
        Route::put('/exams/{exam}', [ExamController::class, 'update']);
        Route::patch('/exams/{exam}', [ExamController::class, 'update']);
        Route::delete('/exams/{exam}', [ExamController::class, 'destroy']);
        Route::apiResource('users', UserController::class);
    });
});
