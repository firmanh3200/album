/**
 * KONFIGURASI PUBLIK FRONTEND
 *
 * File ini terpisah dari index.html agar pengaturan mudah diubah.
 * PENTING: file JavaScript yang dimuat browser tetap dapat dibaca publik.
 * Jangan pernah mengisi Spreadsheet ID, password, token, atau kode dashboard di sini.
 *
 * Isi API_URL dengan URL Web App Google Apps Script yang berakhiran /exec.
 * Contoh: https://script.google.com/macros/s/AKfycb..../exec
 */
window.LEKAS_BERES_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbwlIaAylicS8U8qmlTJmtdCDTaMu8ybWN-fF0ZGoCHpaf3AWCgjEPEsKdK0H-KAV1PV/exec',
  ORGANIZATION: 'Tim Hore',
  PERIOD_LABEL: 'Evaluasi Pemanfaatan Lekas Beres',
  DASHBOARD_ENABLED: true,

  // Jika true, pengguna diminta memasukkan kode dashboard.
  // Kode yang benar disimpan di Script Properties Apps Script, bukan di file ini.
  DASHBOARD_REQUIRES_CODE: false,

  // Jika API_URL kosong, formulir berjalan dalam mode lokal untuk uji coba.
  // Data mode lokal hanya tersimpan di browser pengguna, bukan Spreadsheet.
  ALLOW_LOCAL_MODE: true
};
