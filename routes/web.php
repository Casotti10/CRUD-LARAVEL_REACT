<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProdutoController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::resource('produtos', ProdutoController::class);
});

require __DIR__.'/settings.php';
