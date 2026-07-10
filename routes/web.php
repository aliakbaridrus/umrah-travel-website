<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is a simple example route to serve the Blade view created in this
| workspace. Copy this into your Laravel project's routes/web.php (merge
| with existing routes as appropriate).
|
*/

Route::get('/', function () {
    return view('welcome');
});
