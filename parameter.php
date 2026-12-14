
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Parameter KPI — Majelta</title>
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

                <a href="kpi.php">
                    ♧ &nbsp; Input &amp; Kalkulasi KPI
                </a>

                <a class="active" href="parameter.php">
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

                <span class="tag">URS-03</span>

                <h1>
                    Manajemen Parameter &amp; Bobot KPI
                </h1>

                <p>
                    Atur indikator, target, dan bobot
                    (total wajib 100%) per posisi kerja.
                </p>

                <div class="bubble bubble-one"></div>
                <div class="bubble bubble-two"></div>

            </section>

            <!-- PARAMETER PANEL -->
            <section class="panel parameter-panel">

                <!-- SECTION HEADING -->
                <div class="section-heading">

                    <div>
                        <label>Pilih Posisi / Divisi</label>

                        <select>
                            <option>Admin, Cutting &amp; Jahit</option>
                            <option value="Kontrol Kualitas">Kontrol Kualitas</option>
                            <option value="Finishing &amp; Packing">Finishing &amp; Packing</option>
                            <option value="Pengantaran">Pengantaran</option>
                        </select>
                    </div>

                    <div class="weight-status">
                        Total Bobot:
                        <b id="weightTotal">100%</b>
                    </div>

                    <button
                        class="btn outline"
                        id="addIndicator"
                    >
                        ＋ Tambah Indikator
                    </button>

                </div>

                <!-- WEIGHT BAR -->
                <div class="weight-bar" id="weightBar">
                    <i style="width:30%"></i>
                    <i style="width:45%"></i>
                    <i style="width:25%"></i>
                </div>

                <!-- TABLE HEADER -->
                <div class="table-head">
                    <span>NAMA INDIKATOR</span>
                    <span>TARGET</span>
                    <span>SATUAN</span>
                    <span>BOBOT</span>
                </div>

                <!-- INDICATOR ROWS -->
                <div id="indicatorRows"></div>

                <!-- SAVE BUTTON -->
                <div class="right">

                    <button
                        class="btn primary"
                        id="saveWeights"
                    >
                        ▣ &nbsp; Simpan Perubahan Bobot KPI
                    </button>

                </div>

            </section>

        </main>

    </div>

    <script src="js/app.js"></script>

</body>
</html>
