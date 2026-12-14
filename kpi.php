
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Input KPI — Majelta</title>
    <link rel="stylesheet" href="css/style.css">
</head>

<body>
    <div class="app-shell">

        <!-- SIDEBAR -->
        <aside class="sidebar">

            <a class="brand" href="dashboard.php">
                <span class="brand-mark">✂</span>
                <span>
                    <b>MAJELTA</b>
                    <small>PERFORMANCE</small>
                </span>
            </a>

            <div class="profile">
                <span class="avatar">A</span>
                <span>
                    <b>Admin</b>
                    <small>Owner &amp; Admin Utama</small>
                </span>
            </div>

            <p class="side-label">MENU UTAMA</p>

            <nav class="nav">
                <a href="dashboard.php">
                    ▦ &nbsp; Dashboard &amp; BPR Tracker
                </a>

                <a class="active" href="kpi.php">
                    ♧ &nbsp; Input &amp; Kalkulasi KPI
                </a>

                <a href="parameter.php">
                    ☷ &nbsp; Parameter &amp; Bobot KPI
                </a>

                <a href="karyawan.php">
                    ♙ &nbsp; Data Master Karyawan
                </a>
            </nav>

            <div class="side-bottom">
                <a class="btn outline full" href="staff.php">
                    ⇄ &nbsp; Beralih ke Mode Staf
                </a>

                <a class="logout" href="index.php">
                    ⇥ Keluar Sistem
                </a>
            </div>

        </aside>

        <!-- MAIN CONTENT -->
        <main class="main-content">

            <!-- TOPBAR -->
            <header class="topbar">

                <input
                    class="search"
                    placeholder="⌕  Cari karyawan, pesanan, atau laporan..."
                >

                <div class="top-actions">
                    ♧
                    <span class="avatar">A</span>
                    Admin
                </div>

            </header>

            <!-- BANNER -->
            <section class="banner bubble-area">

                <span class="tag">URS-04 &amp; BPR</span>

                <h1>
                    Input Realisasi &amp; Kalkulasi KPI Otomatis
                </h1>

                <p>
                    Pilih karyawan, isi capaian bulanan, skor &amp;
                    predikat dihitung otomatis.
                </p>

                <div class="bubble bubble-one"></div>
                <div class="bubble bubble-two"></div>

            </section>

            <!-- KPI LAYOUT -->
            <div class="kpi-layout">

                <!-- FORM PENILAIAN -->
                <section class="panel kpi-form">

                    <label>1. Pilih Karyawan yang Dinilai</label>

                    <select id="employee">
                        <option value="Rita" data-role="Admin, Cutting &amp; Jahit">
                            Rita — Admin, Cutting &amp; Jahit
                        </option>

                        <option value="Elis" data-role="Kontrol Kualitas">
                            Elis — Kontrol Kualitas
                        </option>

                        <option value="Erna" data-role="Kontrol Kualitas">
                            Erna — Kontrol Kualitas
                        </option>

                        <option value="Taufan" data-role="Pengantaran">
                            Taufan — Pengantaran
                        </option>

                        <option value="Risa" data-role="Finishing &amp; Packing">
                            Risa — Finishing &amp; Packing
                        </option>
                    </select>

                    <!-- INDIKATOR DIAMBIL OTOMATIS DARI PARAMETER KPI -->
                    <div id="kpiIndicators"></div>

                    <!-- SIMPAN KPI -->
                    <button
                        class="btn primary full"
                        id="saveKpi"
                    >
                        ▣ &nbsp; Simpan Hasil Penilaian ke Dashboard
                    </button>

                </section>

                <!-- HASIL KALKULASI -->
                <aside class="kpi-result">

                    <span class="tag">
                        Mesin Kalkulasi URS-05
                    </span>

                    <h2 id="resultName">Rita</h2>

                    <p>Admin, Cutting &amp; Jahit</p>

                    <div class="score-big">

                        <small>Total Skor Akhir KPI</small>

                        <strong id="totalScore">95.5</strong>

                        <span id="gradeText">
                            Sangat Baik
                        </span>

                    </div>

                    <!-- RUMUS -->
                    <div class="formula">

                        <b>Rumus Perhitungan Otomatis</b>

                        <p>
                            • Skor = (Realisasi ÷ Target) × Bobot (%)
                        </p>

                        <p>
                            • Capaian indikator dibatasi maksimal 110%
                            agar proporsional.
                        </p>

                        <small>
                            Status Data &nbsp;
                            <b>Tersinkronisasi Real-Time</b>
                        </small>

                    </div>

                </aside>

            </div>

        </main>

    </div>

    <script src="js/app.js"></script>

</body>
</html>
