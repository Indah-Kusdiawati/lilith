<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Dashboard — Majelta Performance</title><link rel="stylesheet" href="css/style.css"></head>
<body><div class="app-shell">
  <aside class="sidebar">
    <a class="brand" href="dashboard.php"><span class="brand-mark">✂</span><span><b>MAJELTA</b><small>PERFORMANCE</small></span></a>
    <div class="profile"><span class="avatar">A</span><span><b>Admin</b><small>Owner &amp; Admin Utama</small></span></div>
    <p class="side-label">MENU UTAMA</p>
    <nav class="nav">
      <a class="active" href="dashboard.php">▦ &nbsp; Dashboard &amp; BPR Tracker</a>
      <a href="kpi.php">♧ &nbsp; Input &amp; Kalkulasi KPI</a>
      <a href="parameter.php">☷ &nbsp; Parameter &amp; Bobot KPI</a>
      <a href="karyawan.php">♙ &nbsp; Data Master Karyawan</a>
    </nav>
    <div class="side-bottom"><a class="btn outline full" href="staff.php">⇄ &nbsp; Beralih ke Mode Staf</a><a class="logout" href="index.php">⇥ Keluar Sistem</a></div>
  </aside>
  <div id="butterflyBackground"></div>
  <main class="main-content">
    <header class="topbar"><input class="search" placeholder="⌕  Cari karyawan, pesanan, atau laporan..."><div class="top-actions">♧ <span class="avatar">A</span> Admin</div></header>
    <section class="banner bubble-area"><span class="tag">URS-06 &amp; BPR</span><span class="tag">Periode: November 2026</span><h1>Dashboard Kinerja &amp; Alur Produksi</h1><p>Pantau progres pesanan harian dan rekap skor objektif seluruh staf.</p><div class="banner-actions"><button class="btn light" onclick="window.print()">⇩ Unduh Excel/CSV</button><button class="btn glass" onclick="window.print()">▤ Cetak Laporan PDF</button></div><div class="bubble bubble-one"></div><div class="bubble bubble-two"></div></section>
    <section class="stat-grid">
      <article class="stat-card"><span class="stat-icon pink">⬡</span><div><small>Total Pesanan Bulan Ini</small><h2>48 Pcs</h2><em>▲ 12% dari bulan lalu</em></div></article>
      <article class="stat-card"><span class="stat-icon rose">♙</span><div><small>Rata-rata Skor KPI Tim</small><h2>91.9</h2><em>Predikat Sangat Baik</em></div></article>
      <article class="stat-card"><span class="stat-icon mint">▣</span><div><small>On-Time Delivery Rate</small><h2>94.0%</h2><em>Target minimal: 90%</em></div></article>
      <article class="stat-card"><span class="stat-icon amber">◌</span><div><small>Tingkat Rework (Revisi QC)</small><h2>3.2%</h2><em>Batas maksimal: 5%</em></div></article>
    </section>
    <section class="content-grid">
      <article class="panel score-panel"><h3>Perbandingan Skor Akhir KPI Karyawan</h3><p class="muted">Evaluasi objektif berbasis bobot indikator tiap divisi</p><span class="scale">Skala 0 – 100</span>
        <div class="score-row"><b>Elis<small>Kontrol Kualitas</small></b><div class="bar"><i style="width:96.5%"></i></div><strong>96.5 <small>Sangat Baik</small></strong></div>
        <div class="score-row"><b>Rita<small>Admin, Cutting &amp; Jahit</small></b><div class="bar"><i style="width:95.5%"></i></div><strong>95.5 <small>Sangat Baik</small></strong></div>
        <div class="score-row"><b>Erna<small>Kontrol Kualitas</small></b><div class="bar"><i style="width:91%"></i></div><strong>91.0 <small>Sangat Baik</small></strong></div>
        <div class="score-row"><b>Taufan<small>Pengantaran</small></b><div class="bar"><i style="width:89.5%"></i></div><strong class="gold">89.5 <small>Baik</small></strong></div>
        <div class="score-row"><b>Risa<small>Finishing &amp; Packing</small></b><div class="bar"><i style="width:86.9%"></i></div><strong class="gold">86.9 <small>Baik</small></strong></div>
      </article>
      <article class="panel distribution"><h3>Distribusi Predikat Kinerja</h3><p class="muted">Standar penilaian objektif Majelta Tailor</p>
        <div class="grade"><b>Sangat Baik (&gt; 90)</b><small>Layak untuk produktivitas</small><strong>3</strong></div><div class="grade"><b>Baik (80 – 89)</b><small>Memenuhi standar target</small><strong>2</strong></div><div class="grade"><b>Cukup (70 – 79)</b><small>Evaluasi &amp; pendampingan ringan</small><strong>0</strong></div><div class="grade"><b>Perlu Pembinaan (&lt; 70)</b><small>Coaching intensif oleh Owner</small><strong>0</strong></div>
      </article>
    </section>
    <section class="panel tracker"><div class="section-heading"><div><span class="tag">Alur BPR Digital</span><h3>Pelacak Pesanan Aktif (Order Tracker)</h3><p class="muted">Klik “Selesaikan Tahap” untuk memajukan pesanan sesuai tanggung jawab staf.</p></div><button class="btn primary" id="addOrder">＋ Tambah Pesanan Baru</button></div>
      <div class="stages"><span>1 &nbsp; Order &amp; Admin</span><span>2 &nbsp; Cutting &amp; Jahit</span><span>3 &nbsp; Kontrol Kualitas</span><span>4 &nbsp; Finishing &amp; Packing</span><span>5 &nbsp; Pengantaran</span></div>
<div id="orders"></div>
    </section>

    <!-- ARCHIVE, kotak terpisah -->
    <section class="panel tracker archive-section">
      <span class="tag">Riwayat Pesanan</span>
      <h3>Archive Pesanan</h3>
      <p class="muted">Daftar pesanan yang sudah selesai dikerjakan.</p>
      <div id="orderArchive"></div>
    </section>
  </main>
</div>
<script src="js/app.js"></script>
</body>
</html>