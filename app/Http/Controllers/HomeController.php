<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\File;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    private const ALBUM_PATH = 'images/album';

    private const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

    public function index(): Response
    {
        return Inertia::render('Home', [
            'photos' => $this->albumPhotos(),
        ]);
    }

    private function albumPhotos(): array
    {
        $directory = public_path(self::ALBUM_PATH);

        if (! File::isDirectory($directory)) {
            return [];
        }

        return collect(File::files($directory))
            ->filter(fn ($file) => in_array(strtolower($file->getExtension()), self::ALLOWED_EXTENSIONS))
            ->reject(fn ($file) => str_starts_with(strtolower($file->getFilename()), 'logo_') || str_starts_with(strtolower($file->getFilename()), 'hero-'))
            ->sortBy(fn ($file) => $file->getFilename())
            ->values()
            ->map(fn ($file) => [
                'src' => asset(self::ALBUM_PATH.'/'.rawurlencode($file->getFilename())),
                'alt' => pathinfo($file->getFilename(), PATHINFO_FILENAME),
            ])
            ->all();
    }
}
