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
        if ($dbGalleries->count() > 0) {
            foreach ($dbGalleries as $gal) {
                $imgs = is_array($gal->images) && count($gal->images) > 0 ? $gal->images : [$gal->image_path];
                foreach ($imgs as $idx => $imgSrc) {
                    $formattedPhotos[] = [
                        'id' => $gal->id . '_' . $idx,
                        'batchId' => $gal->id,
                        'src' => $imgSrc,
                        'images' => $imgs,
                        'imageIndex' => $idx,
                        'totalImages' => count($imgs),
                        'alt' => $gal->title . (count($imgs) > 1 ? ' (' . ($idx + 1) . '/' . count($imgs) . ')' : ''),
                        'title' => $gal->title,
                        'departureDate' => $gal->departure_date ?? '',
                        'description' => $gal->description ?? '',
                    ];
                }
            }
        } else {
            // Fallback: Check physical directory if DB is empty
            $albumDir = public_path('images/album');
            if (File::isDirectory($albumDir)) {
                $files = File::files($albumDir);
                foreach ($files as $file) {
                    $filename = $file->getFilename();
                    if (!str_starts_with($filename, 'logo_') && !str_starts_with($filename, 'hero-')) {
                        $formattedPhotos[] = [
                            'id' => $filename,
                            'batchId' => 1,
                            'src' => '/images/album/' . $filename,
                            'images' => ['/images/album/' . $filename],
                            'imageIndex' => 0,
                            'totalImages' => 1,
                            'alt' => 'Dokumentasi Jamaah KSA Tour',
                            'title' => 'Dokumentasi Jamaah KSA Tour',
                            'departureDate' => 'Keberangkatan Terkini',
                            'description' => 'Momen kebersamaan dan kekhusyukan jamaah KSA Tour di Tanah Suci.',
                        ];
                    }
                }
            }
        }

        return Inertia::render('Home', [
            'dbPackages' => $formattedPackages,
            'photos' => $formattedPhotos,
        ]);
    }
}
