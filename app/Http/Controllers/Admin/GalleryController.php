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
            'images' => ['nullable', 'array'],
            'images.*' => ['image', 'mimes:jpeg,png,jpg,webp', 'max:10240'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:10240'],
        ]);

        $uploadedPaths = [];
        $targetDir = public_path('images/album');
        if (!File::isDirectory($targetDir)) {
            File::makeDirectory($targetDir, 0755, true);
        }

        // Handle multiple files
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $file) {
                $filename = time() . '_' . uniqid() . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
                $file->move($targetDir, $filename);
                $uploadedPaths[] = '/images/album/' . $filename;
            }
        } elseif ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
            $file->move($targetDir, $filename);
            $uploadedPaths[] = '/images/album/' . $filename;
        }

        if (empty($uploadedPaths)) {
            return back()->withErrors(['images' => 'Minimal pilih 1 file foto untuk diupload.']);
        }

        Gallery::create([
            'title' => $validated['title'],
            'departure_date' => $validated['departure_date'] ?? null,
            'description' => $validated['description'] ?? null,
            'image_path' => $uploadedPaths[0],
            'images' => $uploadedPaths,
        ]);

        return back()->with('success', count($uploadedPaths) . ' foto keberangkatan berhasil ditambahkan.');
    }

    public function update(Request $request, Gallery $gallery)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'departure_date' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'images' => ['nullable', 'array'],
            'images.*' => ['image', 'mimes:jpeg,png,jpg,webp', 'max:10240'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:10240'],
        ]);

        $uploadedPaths = is_array($gallery->images) ? $gallery->images : [$gallery->image_path];
        $targetDir = public_path('images/album');
        if (!File::isDirectory($targetDir)) {
            File::makeDirectory($targetDir, 0755, true);
        }

        if ($request->hasFile('images')) {
            $newPaths = [];
            foreach ($request->file('images') as $file) {
                $filename = time() . '_' . uniqid() . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
                $file->move($targetDir, $filename);
                $newPaths[] = '/images/album/' . $filename;
            }
            $uploadedPaths = $newPaths;
        } elseif ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
            $file->move($targetDir, $filename);
            $uploadedPaths = ['/images/album/' . $filename];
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
        $gallery->delete();

        return back()->with('success', 'Foto galeri berhasil dihapus.');
    }
}
