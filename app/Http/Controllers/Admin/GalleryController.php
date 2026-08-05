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
            'image' => ['required', 'image', 'mimes:jpeg,png,jpg,webp', 'max:10240'],
        ]);

        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
            
            $targetDir = public_path('images/album');
            if (!File::isDirectory($targetDir)) {
                File::makeDirectory($targetDir, 0755, true);
            }

            $file->move($targetDir, $filename);
            $validated['image_path'] = '/images/album/' . $filename;
        }

        Gallery::create([
            'title' => $validated['title'],
            'departure_date' => $validated['departure_date'] ?? null,
            'description' => $validated['description'] ?? null,
            'image_path' => $validated['image_path'],
        ]);

        return back()->with('success', 'Foto galeri & keterangan keberangkatan berhasil ditambahkan.');
    }

    public function update(Request $request, Gallery $gallery)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'departure_date' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:10240'],
        ]);

        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '', $file->getClientOriginalName());
            
            $targetDir = public_path('images/album');
            if (!File::isDirectory($targetDir)) {
                File::makeDirectory($targetDir, 0755, true);
            }

            $file->move($targetDir, $filename);
            $validated['image_path'] = '/images/album/' . $filename;
        } else {
            $validated['image_path'] = $gallery->image_path;
        }

        $gallery->update([
            'title' => $validated['title'],
            'departure_date' => $validated['departure_date'] ?? null,
            'description' => $validated['description'] ?? null,
            'image_path' => $validated['image_path'],
        ]);

        return back()->with('success', 'Foto galeri & keterangan keberangkatan berhasil diperbarui.');
    }

    public function destroy(Gallery $gallery)
    {
        $gallery->delete();

        return back()->with('success', 'Foto galeri berhasil dihapus.');
    }
}
