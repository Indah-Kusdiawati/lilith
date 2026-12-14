
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Data Karyawan — Majelta</title>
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
            <a href="dashboard.php">▦ &nbsp; Dashboard &amp; BPR Tracker</a>
            <a href="kpi.php">♧ &nbsp; Input &amp; Kalkulasi KPI</a>
            <a href="parameter.php">☷ &nbsp; Parameter &amp; Bobot KPI</a>
            <a class="active" href="karyawan.php">♙ &nbsp; Data Master Karyawan</a>
        </nav>

        <div class="side-bottom">
            <a class="btn outline full" href="staff.php">
                ⇄ &nbsp; Beralih ke Mode Staf
            </a>
            <a class="logout" href="index.php">⇥ Keluar Sistem</a>
        </div>

    </aside>

    <!-- MAIN CONTENT -->
    <main class="main-content">

        <header class="topbar">
            <input class="search"
                placeholder="⌕ Cari karyawan, pesanan, atau laporan...">

            <div class="top-actions">
                ♧ <span class="avatar">A</span> Admin
            </div>
        </header>

        <!-- BANNER -->
        <section class="banner bubble-area">

            <span class="tag">URS-02</span>

            <h1>Master Data Karyawan Majelta Tailor</h1>

            <p>
                Kelola profil staf beserta divisi dan peran kerja operasional.
            </p>

            <button class="btn light banner-add"
                id="addEmployee" type="button">
                ＋ Tambah Karyawan
            </button>

            <div class="bubble bubble-one"></div>
            <div class="bubble bubble-two"></div>

        </section>

        <!-- DATA KARYAWAN -->
        <section class="employee-grid" id="employeeGrid">

            <article class="employee-card">
                <div class="employee-head">
                    <span class="initial">R</span>
                    <div>
                        <b>Rita</b>
                        <small>Admin, Cutting &amp; Jahit</small>
                    </div>
                    <strong>95.5</strong>
                </div>
                <p>Pencatatan order, belanja bahan, pemotongan pola &amp; penjahitan utama.</p>
                <button class="btn outline" type="button">✎ Ubah</button>
                <button class="btn outline remove-employee" type="button">▢ Hapus</button>
            </article>

            <article class="employee-card">
                <div class="employee-head">
                    <span class="initial">E</span>
                    <div>
                        <b>Elis</b>
                        <small>Kontrol Kualitas (QC)</small>
                    </div>
                    <strong>96.5</strong>
                </div>
                <p>Pemeriksaan kualitas hasil jahitan dan membantu pengawasan akhir.</p>
                <button class="btn outline" type="button">✎ Ubah</button>
                <button class="btn outline remove-employee" type="button">▢ Hapus</button>
            </article>

            <article class="employee-card">
                <div class="employee-head">
                    <span class="initial">E</span>
                    <div>
                        <b>Erna</b>
                        <small>Kontrol Kualitas (QC)</small>
                    </div>
                    <strong>91.0</strong>
                </div>
                <p>Pengecekan detail ukuran, kerapian obras, dan pencatatan revisi.</p>
                <button class="btn outline" type="button">✎ Ubah</button>
                <button class="btn outline remove-employee" type="button">▢ Hapus</button>
            </article>

            <article class="employee-card">
                <div class="employee-head">
                    <span class="initial">R</span>
                    <div>
                        <b>Risa</b>
                        <small>Finishing &amp; Packing</small>
                    </div>
                    <strong>86.9</strong>
                </div>
                <p>Pemasangan kancing, setrika uap, dan pengemasan pesanan siap kirim.</p>
                <button class="btn outline" type="button">✎ Ubah</button>
                <button class="btn outline remove-employee" type="button">▢ Hapus</button>
            </article>

            <article class="employee-card">
                <div class="employee-head">
                    <span class="initial">T</span>
                    <div>
                        <b>Taufan</b>
                        <small>Pengantaran</small>
                    </div>
                    <strong>89.5</strong>
                </div>
                <p>Distribusi dan pengantaran pesanan tepat waktu ke alamat pelanggan.</p>
                <button class="btn outline" type="button">✎ Ubah</button>
                <button class="btn outline remove-employee" type="button">▢ Hapus</button>
            </article>

        </section>
<div class="flower-layer" id="flowerLayer" aria-hidden="true"></div>
    </main>
</div>


<!-- POPUP TAMBAH KARYAWAN -->
<div class="modal-overlay" id="employeeModal">

    <div class="employee-modal">

        <div class="modal-header">
            <div>
                <h2>Tambah Karyawan</h2>
                <p>Masukkan informasi karyawan baru Majelta Tailor.</p>
            </div>

            <button type="button" class="close-modal" id="closeModal">
                ×
            </button>
        </div>

        <form id="employeeForm">

            <label for="employeeName">Nama Karyawan</label>

            <input
                type="text"
                id="employeeName"
                placeholder="Masukkan nama lengkap"
                required
            >

            <label for="employeeRole">Sebagai</label>

            <select id="employeeRole" required>
                <option value="">Pilih sebagai</option>
                <option value="Admin">Admin</option>
                <option value="Cutting">Cutting</option>
                <option value="Jahit">Jahit</option>
                <option value="Cutting & Jahit">Cutting &amp; Jahit</option>
                <option value="Kontrol Kualitas (QC)">Kontrol Kualitas (QC)</option>
                <option value="Finishing">Finishing</option>
                <option value="Finishing & Packing">Finishing &amp; Packing</option>
                <option value="Pengantaran">Pengantaran</option>
            </select>

            <div class="modal-actions">

                <button type="button" class="cancel-btn" id="cancelModal">
                    Batal
                </button>

                <button type="submit" class="save-btn">
                    Simpan Karyawan
                </button>

            </div>

        </form>

    </div>
</div>


<!-- POPUP KONFIRMASI HAPUS -->
<div class="modal-overlay" id="deleteModal">

    <div class="employee-modal delete-modal">

        <div class="delete-icon">!</div>

        <h2>Hapus Karyawan?</h2>

        <p>
            Apakah kamu yakin ingin menghapus data karyawan ini?
            Data yang dihapus tidak dapat dikembalikan.
        </p>

        <div class="modal-actions">

            <button type="button" class="cancel-btn" id="cancelDelete">
                Batal
            </button>

            <button type="button" class="save-btn delete-confirm" id="confirmDelete">
                Ya, Hapus
            </button>

        </div>

    </div>
</div>

<script src="js/app.js"></script>

</body>
</html>
