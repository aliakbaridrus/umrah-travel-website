<?php

namespace App\Http\Controllers;

use App\Models\Package;
use App\Models\Gallery;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $dbPackages = Package::orderBy('price_num', 'asc')->get();
        $dbGalleries = Gallery::orderBy('id', 'desc')->get();

        $formattedPackages = $dbPackages->map(function ($pkg) {
            return [
                'id' => (string) $pkg->id,
                'tier' => $pkg->tier,
                'days' => $pkg->days,
                'tagline' => $pkg->tagline ?? '',
                'priceNum' => (int) $pkg->price_num,
                'price' => $pkg->price,
                'hotelStar' => (int) $pkg->hotel_star,
                'hotelName' => $pkg->hotel_name,
                'airline' => $pkg->airline,
                'month' => $pkg->month,
                'monthsAvailable' => [$pkg->month],
                'popular' => (bool) $pkg->popular,
                'badge' => $pkg->badge ?? '',
                'features' => $pkg->features ?? [],
            ];
        })->toArray();

        $formattedPhotos = [];
        foreach ($dbGalleries as $gal) {
            $imgs = is_array($gal->images) && count($gal->images) > 0 ? $gal->images : [$gal->image_path];
            $formattedPhotos[] = [
                'id' => $gal->id,
                'src' => $imgs[0] ?? $gal->image_path,
                'images' => $imgs,
                'totalImages' => count($imgs),
                'alt' => $gal->title,
                'title' => $gal->title,
                'departureDate' => $gal->departure_date ?? '',
                'description' => $gal->description ?? '',
            ];
        }

        return Inertia::render('Home', [
            'dbPackages' => $formattedPackages,
            'photos' => $formattedPhotos,
        ]);
    }
}
