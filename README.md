# Code Lyric Video

Pembuat video lirik bergaya ngetik kode. Tempel lirik, pilih tema editor/terminal, atur kamera sinematik, lalu ekspor MP4 9:16 (1080x1920). Semua berjalan di browser, tanpa server dan tanpa build step.

## Menjalankan
Buka `index.html` langsung, atau lewat server statis (`npx serve .`). Disarankan Chrome/Edge terbaru.

## Alur singkat
1. **Lirik**: tempel teks, atau impor `.lrc` / `.srt` supaya waktu tiap baris langsung pas.
2. **Tema**: tema editor, warna kode, gaya mengetik, emoji, kata bertanda merah.
3. **Kamera**: pilih audio (opsional), gerakan kamera, BPM.
4. **Hasil**: watermark dan kualitas render, lalu **Render dan unduh** (MP4) atau **Rekam langsung**.

Kontrol saat pratinjau: Jeda (juga tombol Spasi), slider seek, Lirik lebih awal/lambat (±0,1 dtk). Pengaturan dan lirik tersimpan otomatis di browser (localStorage).

## Struktur
```
index.html
css/style.css
js/1-config.js       konstanta, palet, tema editor, tabel sintaks bahasa
js/2-lyrics.js       lirik -> token kode, efek ketik, emoji, penjadwalan
js/3-renderer2d.js   gambar baris, IDE penuh, chrome terminal
js/4-camera3d.js     shader WebGL2 dan direktur kamera
js/5-player.js       loop, audio, konfigurasi, Tap sync
js/6-recorder.js     rekam langsung dan render MP4
js/7-ui.js           tombol, jeda/seek, impor LRC/SRT, penyimpanan, tab
```
Skrip klasik berbagi satu scope global, jadi **urutan `<script>` di `index.html` harus dipertahankan**.

## Catatan teknis
- Render MP4 memakai WebCodecs + `mp4-muxer@5.1.3` (dimuat dari CDN jsDelivr). Untuk pemakaian offline, unduh `mp4-muxer.js` dan ubah `src` di `index.html`.
- Tanpa WebCodecs (mis. Safari lama / Firefox) gunakan **Rekam langsung** (realtime, layar harus tetap aktif).
- Di perangkat RAM kecil (`deviceMemory <= 4`) render memakai resolusi internal 1x agar tidak kehabisan memori.
