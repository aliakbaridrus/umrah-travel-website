<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Package extends Model
{
    use HasFactory;

    protected $fillable = [
        'tier',
        'days',
        'tagline',
        'price_num',
        'price',
        'hotel_star',
        'hotel_name',
        'airline',
        'month',
        'badge',
        'popular',
        'features',
    ];

    protected $casts = [
        'popular' => 'boolean',
        'features' => 'array',
        'price_num' => 'integer',
        'hotel_star' => 'integer',
    ];
}
