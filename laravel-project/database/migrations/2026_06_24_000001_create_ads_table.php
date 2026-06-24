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
        Schema::create('ads', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->decimal('price', 12, 2);
            $table->string('price_period')->nullable(); // e.g. "month", "day" or NULL for absolute price
            $table->string('location');
            $table->string('category');
            $table->string('image_url')->nullable();
            $table->text('description')->nullable();
            $table->enum('condition', ['New', 'Like New', 'Used', 'Fair'])->default('New');
            $table->unsignedInteger('views')->default(0);
            $table->boolean('is_popular')->default(false);
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ads');
    }
};
