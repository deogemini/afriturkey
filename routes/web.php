<?php

use App\Http\Controllers\Admin\AppointmentRequestController;
use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\ClinicalCaseController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\GallerySlideController;
use App\Http\Controllers\Admin\OpeningHourController;
use App\Http\Controllers\Admin\PublicationArticleController;
use App\Http\Controllers\Admin\PublicationChapterController;
use App\Http\Controllers\Admin\PublicationController;
use App\Http\Controllers\Admin\ServiceController;
use App\Http\Controllers\Admin\SiteSettingController;
use App\Http\Controllers\Admin\TeamMemberController;
use Illuminate\Support\Facades\Route;

/*
 * Admin panel JSON endpoints. They use the session (web) guard so the React admin
 * signs in with a regular Laravel session cookie and CSRF protection.
 */
Route::prefix('admin-api')->name('admin.')->group(function (): void {
    Route::post('login', [AuthController::class, 'login'])->middleware('throttle:6,1')->name('login');
    Route::post('logout', [AuthController::class, 'logout'])->name('logout');
    Route::get('me', [AuthController::class, 'me'])->name('me');

    Route::middleware(['auth', 'admin'])->group(function (): void {
        Route::get('dashboard', DashboardController::class)->name('dashboard');

        Route::apiResource('appointment-requests', AppointmentRequestController::class)->only(['index', 'update', 'destroy']);
        Route::apiResource('services', ServiceController::class)->only(['index', 'update']);
        Route::apiResource('team-members', TeamMemberController::class)->except(['show']);
        Route::apiResource('clinical-cases', ClinicalCaseController::class)->except(['show']);
        Route::apiResource('opening-hours', OpeningHourController::class)->except(['show']);
        Route::apiResource('gallery-slides', GallerySlideController::class)->except(['show']);
        Route::apiResource('publications', PublicationController::class)->only(['index', 'update']);
        Route::apiResource('publications.chapters', PublicationChapterController::class)->except(['show'])->scoped();
        Route::apiResource('publications.articles', PublicationArticleController::class)->except(['show'])->scoped();

        Route::get('settings', [SiteSettingController::class, 'index'])->name('settings.index');
        Route::put('settings', [SiteSettingController::class, 'update'])->name('settings.update');
    });
});

/*
 * The React single-page app handles every other route: the public website and /admin.
 */
Route::view('/{any?}', 'app')
    ->where('any', '^(?!api/|admin-api/|up$|build/|images/|storage/).*$')
    ->name('spa');
