<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdController;
use App\Http\Controllers\AuthController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// Main Dashboard & Search
Route::get('/', [AdController::class, 'index'])->name('ads.index');

// Advertisement Details Detail/View counts
Route::get('/ads/{ad}', [AdController::class, 'show'])->name('ads.show');

// Authenticated or Guest Listing uploads
Route::post('/ads', [AdController::class, 'store'])->name('ads.store');

// Guest & Member Authentication
Route::post('/login', [AuthController::class, 'login'])->name('login');
Route::post('/register', [AuthController::class, 'register'])->name('register');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
