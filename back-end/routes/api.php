<?php

use App\Http\Controllers\AccommodationController;
use App\Http\Controllers\ActivityController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BookingController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// --- ROUTES PUBLIQUES (Tout le monde peut y accéder) ---

Route::post('/login', [AuthController::class, 'login']);

Route::post('/register', [AuthController::class, 'register']);

// Tout le monde peut voir les logements
Route::get('/accommodations', [AccommodationController::class, 'index']);
Route::get('/accommodations/{accommodation}', [AccommodationController::class, 'show']);

// IMPORTANT : Tout le monde peut réserver (Invité ou Connecté)
Route::post('/bookings', [BookingController::class, 'store']);

Route::get('/activities', [ActivityController::class, 'index']);
Route::get('/activities/{activity}', [ActivityController::class, 'show']);

// --- ROUTES PROTÉGÉES (Connectés seulement) ---

Route::middleware('auth:sanctum')->group(function(){

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

     // Gestion des logements (Admin/Manager)
    Route::post('/accommodations', [AccommodationController::class, 'store']);
    Route::put('/accommodations/{accommodation}', [AccommodationController::class, 'update']);
    Route::delete('/accommodations/{accommodation}', [AccommodationController::class, 'destroy']);

    // Voir SES propres réservations (Seulement si connecté)
    Route::get('/my-bookings', [BookingController::class, 'myBookings']);

    Route::get('/bookings', [BookingController::class, 'index']);
    Route::get('/bookings/{booking}', [BookingController::class, 'show']);
    Route::patch('/bookings/{booking}/status', [BookingController::class, 'updateStatus']);
    Route::patch('/bookings/{booking}/cancel', [BookingController::class, 'cancel']);

    // Gestion des Activités
    Route::post('/activities', [ActivityController::class, 'store']);
    Route::put('/activities/{activity}', [ActivityController::class, 'update']);
    Route::delete('/activities/{activity}', [ActivityController::class, 'destroy']);
});



