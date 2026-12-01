<?php

use App\Http\Controllers\Api\AppointmentRequestController;
use App\Http\Controllers\Api\ClinicalCaseController;
use App\Http\Controllers\Api\PublicationController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\SiteController;
use App\Http\Controllers\Api\TeamMemberController;
use Illuminate\Support\Facades\Route;

Route::name('api.')->group(function (): void {
    Route::get('site', SiteController::class)->name('site');
    Route::get('services', [ServiceController::class, 'index'])->name('services.index');
    Route::get('services/{service:slug}', [ServiceController::class, 'show'])->name('services.show');
    Route::get('team', [TeamMemberController::class, 'index'])->name('team.index');
    Route::get('cases', [ClinicalCaseController::class, 'index'])->name('cases.index');
    Route::get('publications', [PublicationController::class, 'index'])->name('publications.index');
    Route::post('appointment-requests', [AppointmentRequestController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('appointment-requests.store');
});
