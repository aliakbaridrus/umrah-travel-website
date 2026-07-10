/* =============================================
   KSA Tour Travel - cf-iframe.js
   File ini digunakan jika halaman dijalankan
   di dalam iframe (mis. builder / preview).
   Kosongkan atau isi sesuai kebutuhan platform.
   ============================================= */

// Contoh: kirim tinggi halaman ke parent frame
(function () {
  function sendHeight() {
    if (window.parent !== window) {
      window.parent.postMessage(
        { type: "resize", height: document.body.scrollHeight },
        "*",
      );
    }
  }

  window.addEventListener("load", sendHeight);
  window.addEventListener("resize", sendHeight);
})();
