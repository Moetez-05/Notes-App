<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\NoteController;
//route public
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
//route prive maynjm yethelou ela maykoun 3and user tocken
Route::middleware('auth:sanctum')->group(function () {

    Route::get('/notes', [NoteController::class, 'index']);
    //traja3 notes
    Route::post('/notes', [NoteController::class, 'store']);
    //ajoute notes
    Route::put('/notes/{id}', [NoteController::class, 'update']);
    //modifier note
    Route::delete('/notes/{id}', [NoteController::class, 'destroy']);
    //supprimer note
    Route::post('/logout', [AuthController::class, 'logout']);
    //supprimer tocken
});
    