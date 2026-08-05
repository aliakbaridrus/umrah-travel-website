<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Package;
use Illuminate\Http\Request;

class PackageController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'tier' => ['required', 'string', 'max:255'],
            'days' => ['required', 'string', 'max:255'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'price_num' => ['required', 'numeric', 'min:0'],
            'price' => ['required', 'string', 'max:255'],
            'hotel_star' => ['required', 'integer', 'min:1', 'max:5'],
            'hotel_name' => ['required', 'string', 'max:255'],
            'airline' => ['required', 'string', 'max:255'],
            'month' => ['required', 'string', 'max:255'],
            'badge' => ['nullable', 'string', 'max:255'],
            'popular' => ['boolean'],
            'features' => ['nullable', 'array'],
            'features.*' => ['string'],
        ]);

        Package::create($validated);

        return back()->with('success', 'Paket harga berhasil ditambahkan.');
    }

    public function update(Request $request, Package $package)
    {
        $validated = $request->validate([
            'tier' => ['required', 'string', 'max:255'],
            'days' => ['required', 'string', 'max:255'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'price_num' => ['required', 'numeric', 'min:0'],
            'price' => ['required', 'string', 'max:255'],
            'hotel_star' => ['required', 'integer', 'min:1', 'max:5'],
            'hotel_name' => ['required', 'string', 'max:255'],
            'airline' => ['required', 'string', 'max:255'],
            'month' => ['required', 'string', 'max:255'],
            'badge' => ['nullable', 'string', 'max:255'],
            'popular' => ['boolean'],
            'features' => ['nullable', 'array'],
            'features.*' => ['string'],
        ]);

        $package->update($validated);

        return back()->with('success', 'Paket harga berhasil diperbarui.');
    }

    public function destroy(Package $package)
    {
        $package->delete();

        return back()->with('success', 'Paket harga berhasil dihapus.');
    }
}
