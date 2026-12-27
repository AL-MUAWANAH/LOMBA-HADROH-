/**
 * KONFIGURASI REALTIME LOMBA HADROH (GITHUB PAGES)
 *
 * Cara mengaktifkan sinkronisasi realtime antar 3 HP juri:
 * 1. Buat proyek gratis di https://console.firebase.google.com
 * 2. Buka menu Build -> Realtime Database -> Create Database (pilih Start in test mode)
 * 3. Salin URL database Anda, contoh:
 *    https://lomba-hadroh-default-rtdb.asia-southeast1.firebasedatabase.app
 * 4. Tempel URL tersebut ke FIREBASE_DB_URL di bawah ini (tanpa garis miring di akhir).
 *
 * Jika dibiarkan kosong, aplikasi otomatis berjalan dalam Mode Lokal (offline).
 */
window.HADROH_CONFIG = {
  FIREBASE_DB_URL: "https://hadroh-fd4e3-default-rtdb.asia-southeast1.firebasedatabase.app/
",
  EVENT_NAME: "Lomba Hadroh 2026",
  DEFAULT_PINS: {
    vokal: "1111",
    aransemen: "2222",
    performa: "3333",
    admin: "0000"
  }
};
