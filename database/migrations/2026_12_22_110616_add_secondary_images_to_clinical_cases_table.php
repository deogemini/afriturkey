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
        Schema::table('clinical_cases', function (Blueprint $table) {
            $table->string('secondary_image')->nullable()->after('image');
            $table->string('secondary_image_alt')->nullable()->after('image_alt');
            $table->string('secondary_image_label', 40)->nullable()->after('secondary_image_alt');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('clinical_cases', function (Blueprint $table) {
            $table->dropColumn(['secondary_image', 'secondary_image_alt', 'secondary_image_label']);
        });
    }
};
