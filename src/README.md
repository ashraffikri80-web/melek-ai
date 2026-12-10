# Sumber build modul

Modul 1 (`/index.html`) dan Modul 2 (`/lanjutan/index.html`) dirakit dari berkas di folder ini.

- `m1_body.new.html`, `m2_body.new.html`: isi halaman (templat dengan penanda `{{SVG:...}}`)
- `m1_body.orig.html`, `m2_body.orig.html`: sumber ilustrasi sampul bab yang diambil `svgfill.py`
- `m1_app.js`, `m2_app.js`: interaksi dan simulasi
- `m1.css`, `m2.css`, `extra.css`: gaya

Cara membangun: salin folder ini ke `/home/user/b`, lalu jalankan `bash make.sh` (path di `build.py` bersifat absolut). Periksa dengan `node check.js <berkas>`.
