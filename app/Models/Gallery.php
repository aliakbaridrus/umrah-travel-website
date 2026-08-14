<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'departure_date',
        'description',
        'image_path',
        'images',
    ];

    protected $casts = [
        'images' => 'array',
    ];
}
