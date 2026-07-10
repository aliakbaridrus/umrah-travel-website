# KSA Tour — Laravel integration notes

Files added in this workspace are meant to be dropped into a Laravel project to preserve the original `index.html` look and animations with organized assets.

Files added:

- `resources/views/layouts/app.blade.php` — base layout linking assets and external SDKs
- `resources/views/welcome.blade.php` — page view (contains navbar + hero; other sections moved to assets)
- `public/css/app.css` — extracted CSS styles
- `public/js/app.js` — extracted JS behaviors (menu, contact form, elementSdk init)
- `routes/web.php` — example route to serve `welcome`

How to use:

1. Create or use an existing Laravel project.
   ```bash
   composer create-project laravel/laravel ksa-tour
   cd ksa-tour
   ```
2. Copy the files from this workspace into the matching locations in your Laravel project (overwrite or merge as needed):
   - `resources/views/layouts/app.blade.php`
   - `resources/views/welcome.blade.php`
   - `public/css/app.css`
   - `public/js/app.js`
   - merge the snippet from `routes/web.php` into your project's `routes/web.php`

3. Start the dev server:
   ```bash
   php artisan serve
   ```

Notes & caveats:

- This setup preserves the original Tailwind CDN usage and lucide icons via CDN. For production prefer building Tailwind with npm and compiling assets.
- The workspace references `/_sdk/element_sdk.js` and `/_sdk/data_sdk.js` (present in original site). Ensure those endpoints exist in your deployment or remove the `elementSdk` initialization in `public/js/app.js`.
- I extracted the primary styles and scripts; some large inline SVGs or repeated HTML were truncated in the view for brevity — you can copy any missing SVG blocks from the original `index.html` into `resources/views/welcome.blade.php`.

If you want, saya bisa:

- Memindahkan seluruh HTML (lengkap) ke `welcome.blade.php` sehingga tidak perlu menyalin manual.
- Mengubah ke build pipeline (Tailwind + Vite) agar assets ter-compile untuk produksi.
