# Sistem Penilaian Lomba Hadroh Realtime (GitHub Pages)

Paket ini tinggal diunggah (*upload*) langsung ke repository **GitHub** untuk menghasilkan **link web publik gratis** yang mendukung **3 juri input bersamaan (skala 50–100)** dan **klasemen realtime**.

## Isi Repository
- `index.html` — Aplikasi web penilaian (3 juri + Admin + klasemen otomatis + CSV)
- `config.js` — Pengaturan nama acara, PIN default, dan URL Firebase Realtime
- `README.md` — Panduan ini

## Langkah 1: Aktifkan Database Realtime Gratis (Firebase)
1. Buka [Firebase Console](https://console.firebase.google.com) dan login dengan akun Google.
2. Klik **Add project** (beri nama bebas, misalnya `lomba-hadroh-2026`).
3. Buka menu **Build → Realtime Database → Create Database**.
4. Pilih lokasi server terdekat (misalnya **Singapore / asia-southeast1**), lalu pilih **Start in test mode** → **Enable**.
5. Salin **URL Database** (contoh: `https://lomba-hadroh-2026-default-rtdb.asia-southeast1.firebasedatabase.app`).
6. Buka file `config.js` dan tempel URL tersebut ke `FIREBASE_DB_URL`:
   ```js
   FIREBASE_DB_URL: "https://lomba-hadroh-2026-default-rtdb.asia-southeast1.firebasedatabase.app",
   ```

## Langkah 2: Upload ke GitHub & Publish Gratis
1. Buat repository baru di GitHub (misalnya `lomba-hadroh`, pilih **Public**).
2. Klik **Add file → Upload files**, lalu unggah `index.html`, `config.js`, dan `README.md`.
3. Klik **Commit changes**.
4. Masuk ke tab **Settings → Pages**.
5. Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch** → Branch **`main`** → folder **`/ (root)`** → **Save**.
6. Tunggu sekitar 1 menit, maka link publik Anda aktif di:
   `https://USERNAME-ANDA.github.io/lomba-hadroh/`

## PIN Bawaan (Bisa Diubah di `config.js`)
- **Juri Vokal:** `1111`
- **Juri Aransemen:** `2222`
- **Juri Performa:** `3333`
- **Admin / Panitia:** `0000`
