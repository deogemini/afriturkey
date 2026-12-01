<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('clinical_cases', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('title');
            $table->string('category');
            $table->string('label')->nullable();
            $table->text('summary')->nullable();
            $table->string('image')->nullable();
            $table->string('image_alt')->nullable();
            $table->string('layout');
            $table->string('section')->default('featured');
            $table->string('url')->nullable();
            $table->string('cta_label')->nullable();
            $table->boolean('has_full_journey')->default(false);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('clinical_cases');
    }
};
