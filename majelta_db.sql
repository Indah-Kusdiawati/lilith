-- ============================================================================
-- DATABASE: majelta_performance
-- Sistem Penilaian Kinerja & Alur Produksi (Majelta Tailor)
-- Tersinkronisasi 100% dengan Struktur Frontend LILITH
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `majelta_performance`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `majelta_performance`;

-- ----------------------------------------------------------------------------
-- 1. TABEL USERS (Autentikasi Owner/Admin & Staf - index.html)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `kpi_assessment_details`;
DROP TABLE IF EXISTS `kpi_assessments`;
DROP TABLE IF EXISTS `kpi_parameters`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `employees`;
DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `role` ENUM('admin', 'staff') NOT NULL DEFAULT 'admin',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `users` (`id`, `username`, `password`, `full_name`, `role`) VALUES
(1, 'admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'admin'),
(2, 'owner@majelta.id', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Owner & Admin Utama', 'admin'),
(3, 'rita', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Rita', 'staff');

-- ----------------------------------------------------------------------------
-- 2. TABEL EMPLOYEES (Master Data Karyawan - karyawan.html, dashboard.html, kpi.html)
-- ----------------------------------------------------------------------------
CREATE TABLE `employees` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `role` VARCHAR(100) NOT NULL,
  `score` DECIMAL(5,1) NOT NULL DEFAULT 0.0,
  `description` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `employees` (`id`, `name`, `role`, `score`, `description`) VALUES
(1, 'Rita', 'Admin, Cutting & Jahit', 95.5, 'Pencatatan order, belanja bahan, pemotongan pola & penjahitan utama.'),
(2, 'Elis', 'Kontrol Kualitas (QC)', 96.5, 'Pemeriksaan kualitas hasil jahitan dan membantu pengawasan akhir.'),
(3, 'Erna', 'Kontrol Kualitas (QC)', 91.0, 'Pengecekan detail ukuran, kerapian obras, dan pencatatan revisi.'),
(4, 'Risa', 'Finishing & Packing', 86.9, 'Pemasangan kancing, setrika uap, dan pengemasan pesanan siap kirim.'),
(5, 'Taufan', 'Pengantaran', 89.5, 'Distribusi dan pengantaran pesanan tepat waktu ke alamat pelanggan.');

-- ----------------------------------------------------------------------------
-- 3. TABEL KPI_PARAMETERS (Parameter & Bobot KPI per Posisi - parameter.html & kpi.html)
--    Total bobot wajib = 100% per posisi/divisi
-- ----------------------------------------------------------------------------
CREATE TABLE `kpi_parameters` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `position` VARCHAR(100) NOT NULL,
  `indicator_name` VARCHAR(150) NOT NULL,
  `target` DECIMAL(6,2) NOT NULL DEFAULT 100.00,
  `unit` VARCHAR(20) NOT NULL DEFAULT '%',
  `weight` INT UNSIGNED NOT NULL,
  `sort_order` TINYINT UNSIGNED NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_position` (`position`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `kpi_parameters` (`position`, `indicator_name`, `target`, `unit`, `weight`, `sort_order`) VALUES
-- Posisi 1: Admin, Cutting & Jahit (Total = 100%)
('Admin, Cutting & Jahit', 'Ketepatan Pencatatan Order & Pola', 100.00, '%', 30, 1),
('Admin, Cutting & Jahit', 'Kecepatan & Kerapian Jahitan', 95.00, '%', 45, 2),
('Admin, Cutting & Jahit', 'Efisiensi Penggunaan Bahan', 90.00, '%', 25, 3),

-- Posisi 2: Kontrol Kualitas (QC) (Total = 100%)
('Kontrol Kualitas (QC)', 'Akurasi Pemeriksaan Detail & Ukuran', 100.00, '%', 40, 1),
('Kontrol Kualitas (QC)', 'Tingkat Lolos QC Tanpa Rework', 95.00, '%', 35, 2),
('Kontrol Kualitas (QC)', 'Ketepatan Waktu Inspeksi Akhir', 95.00, '%', 25, 3),

-- Posisi 3: Finishing & Packing (Total = 100%)
('Finishing & Packing', 'Kerapian Setrika Uap & Pemasangan Kancing', 100.00, '%', 40, 1),
('Finishing & Packing', 'Kelengkapan & Keamanan Kemasan', 100.00, '%', 35, 2),
('Finishing & Packing', 'Kecepatan Penyelesaian Packing', 90.00, '%', 25, 3),

-- Posisi 4: Pengantaran (Total = 100%)
('Pengantaran', 'Ketepatan Waktu Pengantaran (On-Time Delivery)', 95.00, '%', 50, 1),
('Pengantaran', 'Kondisi Pesanan Diterima Pelanggan', 100.00, '%', 30, 2),
('Pengantaran', 'Konfirmasi & Bukti Serah Terima', 100.00, '%', 20, 3);

-- ----------------------------------------------------------------------------
-- 4. TABEL KPI_ASSESSMENTS (Riwayat Penilaian Bulanan KPI - kpi.html & dashboard.html)
-- ----------------------------------------------------------------------------
CREATE TABLE `kpi_assessments` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `employee_id` INT UNSIGNED NOT NULL,
  `period` VARCHAR(50) NOT NULL DEFAULT 'November 2026',
  `total_score` DECIMAL(5,1) NOT NULL,
  `grade` VARCHAR(50) NOT NULL,
  `assessed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_assessment_employee` (`employee_id`),
  CONSTRAINT `fk_assessment_employee` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `kpi_assessments` (`id`, `employee_id`, `period`, `total_score`, `grade`) VALUES
(1, 1, 'November 2026', 95.5, 'Sangat Baik'),
(2, 2, 'November 2026', 96.5, 'Sangat Baik'),
(3, 3, 'November 2026', 91.0, 'Sangat Baik'),
(4, 4, 'November 2026', 86.9, 'Baik'),
(5, 5, 'November 2026', 89.5, 'Baik');

-- ----------------------------------------------------------------------------
-- 5. TABEL KPI_ASSESSMENT_DETAILS (Detail Realisasi per Indikator KPI)
-- ----------------------------------------------------------------------------
CREATE TABLE `kpi_assessment_details` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `assessment_id` INT UNSIGNED NOT NULL,
  `indicator_name` VARCHAR(150) NOT NULL,
  `target` DECIMAL(6,2) NOT NULL,
  `weight` INT UNSIGNED NOT NULL,
  `realization` DECIMAL(6,2) NOT NULL,
  `achieved_score` DECIMAL(5,1) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_detail_assessment` (`assessment_id`),
  CONSTRAINT `fk_detail_assessment` FOREIGN KEY (`assessment_id`) REFERENCES `kpi_assessments` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `kpi_assessment_details` (`assessment_id`, `indicator_name`, `target`, `weight`, `realization`, `achieved_score`) VALUES
-- Rita (95.5)
(1, 'Ketepatan Pencatatan Order & Pola', 100.00, 30, 95.00, 28.5),
(1, 'Kecepatan & Kerapian Jahitan', 95.00, 45, 92.00, 43.6),
(1, 'Efisiensi Penggunaan Bahan', 90.00, 25, 84.20, 23.4),
-- Elis (96.5)
(2, 'Akurasi Pemeriksaan Detail & Ukuran', 100.00, 40, 97.00, 38.8),
(2, 'Tingkat Lolos QC Tanpa Rework', 95.00, 35, 92.00, 33.9),
(2, 'Ketepatan Waktu Inspeksi Akhir', 95.00, 25, 90.50, 23.8),
-- Erna (91.0)
(3, 'Akurasi Pemeriksaan Detail & Ukuran', 100.00, 40, 91.00, 36.4),
(3, 'Tingkat Lolos QC Tanpa Rework', 95.00, 35, 86.50, 31.9),
(3, 'Ketepatan Waktu Inspeksi Akhir', 95.00, 25, 86.30, 22.7),
-- Risa (86.9)
(4, 'Kerapian Setrika Uap & Pemasangan Kancing', 100.00, 40, 87.00, 34.8),
(4, 'Kelengkapan & Keamanan Kemasan', 100.00, 35, 87.00, 30.5),
(4, 'Kecepatan Penyelesaian Packing', 90.00, 25, 77.80, 21.6),
-- Taufan (89.5)
(5, 'Ketepatan Waktu Pengantaran (On-Time Delivery)', 95.00, 50, 85.00, 44.7),
(5, 'Kondisi Pesanan Diterima Pelanggan', 100.00, 30, 90.00, 27.0),
(5, 'Konfirmasi & Bukti Serah Terima', 100.00, 20, 89.00, 17.8);

-- ----------------------------------------------------------------------------
-- 6. TABEL ORDERS (Alur BPR Digital / Order Tracker & Archive - dashboard.html & staff.html)
--    stage 1 = Order & Admin
--    stage 2 = Cutting & Jahit
--    stage 3 = Kontrol Kualitas
--    stage 4 = Finishing & Packing
--    stage 5 = Pengantaran
--    stage 6 = Selesai & Diarsipkan (Archive)
-- ----------------------------------------------------------------------------
CREATE TABLE `orders` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `customer` VARCHAR(120) NOT NULL,
  `item` VARCHAR(200) NOT NULL,
  `deadline` DATE NOT NULL,
  `stage` TINYINT UNSIGNED NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci AUTO_INCREMENT=104;

INSERT INTO `orders` (`id`, `customer`, `item`, `deadline`, `stage`) VALUES
(101, 'Ibu Nabila', '2 Kebaya Wisuda Modern', '2026-11-14', 2),
(102, 'Butik Melati', '6 Dress Bridesmaid Satin', '2026-11-15', 3),
(103, 'Ibu Dewi', '1 Setelan Blazer Kantor', '2026-11-16', 4);
