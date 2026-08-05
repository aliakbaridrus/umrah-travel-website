<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Package;
use App\Models\Gallery;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $packages = Package::orderBy('id', 'desc')->get();
        $galleries = Gallery::orderBy('id', 'desc')->get();

        return Inertia::render('Admin/Dashboard', [
            'packages' => $packages,
            'galleries' => $galleries,
        ]);
    }
}
