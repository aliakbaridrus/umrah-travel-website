<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class GalleryController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'departure_date' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'images' => ['nullable'],
            'images.*' => ['nullable', 'file', 'mimes:jpeg,png,jpg,webp,gif,jfif,heic', 'max:25600'],
            'image' => ['nullable', 'file', 'mimes:jpeg,png,jpg,webp,gif,jfif,heic', 'max:25600'],
        ]);

        $uploadedPaths = [];
        $targetDir = public_path('images/album');
        if (!File::isDirectory($targetDir)) {
            File::makeDirectory($targetDir, 0755, true);
        }

        // Handle multiple files from input 'images'
        if ($request->hasFile('images')) {
            $files = $request->file('images');
            if (!is_array($files)) {
                $files = [$files];
            }
            foreach ($files as $file) {
                if ($file && $file->isValid()) {
                    $cleanName = preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
                    $filename = time() . '_' . uniqid() . '_' . $cleanName;
                    $file->move($targetDir, $filename);
                    $uploadedPaths[] = '/images/album/' . $filename;
                }
            }
        }

        // Handle single file fallback from input 'image'
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            if ($file && $file->isValid()) {
                $cleanName = preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
                $filename = time() . '_' . uniqid() . '_' . $cleanName;
                $file->move($targetDir, $filename);
                $uploadedPaths[] = '/images/album/' . $filename;
            }
        }

        if (empty($uploadedPaths)) {
            return back()->withErrors(['images' => 'Silakan pilih minimal 1 file foto valid untuk diupload.']);
        }

        Gallery::create([
            'title' => $validated['title'],
            'departure_date' => $validated['departure_date'] ?? null,
            'description' => $validated['description'] ?? null,
            'image_path' => $uploadedPaths[0],
            'images' => $uploadedPaths,
        ]);

        return back()->with('success', count($uploadedPaths) . ' foto keberangkatan berhasil disimpan.');
    }

    public function update(Request $request, Gallery $gallery)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'departure_date' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'images' => ['nullable'],
            'images.*' => ['nullable', 'file', 'mimes:jpeg,png,jpg,webp,gif,jfif,heic', 'max:25600'],
            'image' => ['nullable', 'file', 'mimes:jpeg,png,jpg,webp,gif,jfif,heic', 'max:25600'],
        ]);

        $uploadedPaths = is_array($gallery->images) && count($gallery->images) > 0 ? $gallery->images : [$gallery->image_path];
        $targetDir = public_path('images/album');
        if (!File::isDirectory($targetDir)) {
            File::makeDirectory($targetDir, 0755, true);
        }

        if ($request->hasFile('images')) {
            $files = $request->file('images');
            if (!is_array($files)) {
                $files = [$files];
            }
            $newPaths = [];
            foreach ($files as $file) {
                if ($file && $file->isValid()) {
                    $cleanName = preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
                    $filename = time() . '_' . uniqid() . '_' . $cleanName;
                    $file->move($targetDir, $filename);
                    $newPaths[] = '/images/album/' . $filename;
                }
            }
            if (count($newPaths) > 0) {
                $uploadedPaths = $newPaths;
            }
        } elseif ($request->hasFile('image')) {
            $file = $request->file('image');
            if ($file && $file->isValid()) {
                $cleanName = preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
                $filename = time() . '_' . uniqid() . '_' . $cleanName;
                $file->move($targetDir, $filename);
                $uploadedPaths = ['/images/album/' . $filename];
            }
        }

        $gallery->update([
            'title' => $validated['title'],
            'departure_date' => $validated['departure_date'] ?? null,
            'description' => $validated['description'] ?? null,
            'image_path' => $uploadedPaths[0] ?? $gallery->image_path,
            'images' => $uploadedPaths,
        ]);

        return back()->with('success', 'Foto galeri & keterangan keberangkatan berhasil diperbarui.');
    }

    public function destroy(Gallery $gallery)
    {
        $paths = is_array($gallery->images) ? $gallery->images : [];
        if ($gallery->image_path && !in_array($gallery->image_path, $paths)) {
            $paths[] = $gallery->image_path;
        }

        foreach ($paths as $path) {
            $fullPath = public_path(ltrim($path, '/'));
            $filename = basename($fullPath);
            if (
                File::exists($fullPath) &&
                !str_starts_with($filename, 'logo_') &&
                !str_starts_with($filename, 'hero-')
            ) {
                File::delete($fullPath);
            }
        }

        $gallery->delete();

        return back()->with('success', 'Foto galeri berhasil dihapus.');
    }
}
