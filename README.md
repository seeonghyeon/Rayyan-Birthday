# Untuk Rayyan ♡
Website ucapan ulang tahun interaktif (HTML, CSS, JavaScript murni; tanpa build).

## Menjalankan
Buka `index.html` di browser, atau jalankan `python3 -m http.server` lalu buka http://localhost:8000

## GitHub Pages
1. Buat repository, lalu dari folder ini:
   `git init && git add . && git commit -m "Untuk Rayyan" && git branch -M main`
   `git remote add origin https://github.com/USERNAME/REPO.git && git push -u origin main`
2. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.

## Vercel
Import repository di vercel.com, Framework Preset: **Other**, tanpa build command, lalu Deploy.

## Struktur
- `index.html` halaman dan ilustrasi SVG orisinal
- `css/style.css` tampilan dan animasi
- `js/sky.js` bintang; `js/music.js` piano; `js/main.js` interaksi

Font dimuat dari Google Fonts (cadangan: Georgia).
