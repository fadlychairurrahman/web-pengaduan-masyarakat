import Link from "next/link";
import Jumbotron from "./components/Jumbotron";
import "./home.css";

export default function HomePage() {
  return (
    <div className="landing-wrapper">
      {/* Navbar */}
      <header className="navbar">
        <div className="container navbar-inner">
          <Link href="/" className="brand">
            LaporWarga
          </Link>

          <nav className="nav-links">
            <a href="#alur" className="nav-link">
              Alur Pengaduan
            </a>
            <Link href="/cek-status" className="nav-link">
              Cek Status
            </Link>
            <Link href="/lapor" className="btn-primary">
              Buat Laporan
            </Link>
          </nav>
        </div>
      </header>

      {/* Jumbotron (menggantikan Hero Section lama) */}
      <Jumbotron />

      {/* Statistik Ringkas */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">128</div>
              <div className="stat-label">Total Laporan Masuk</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24</div>
              <div className="stat-label">Sedang Diproses</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">104</div>
              <div className="stat-label">Laporan Selesai</div>
            </div>
          </div>
        </div>
      </section>

      {/* Alur Pengaduan */}
      <section id="alur" className="steps-section">
        <div className="container">
          <h2 className="section-title">Cara Kerja Pengaduan</h2>
          <p className="section-desc">
            Tiga langkah mudah untuk menyampaikan laporan hingga selesai
            ditangani.
          </p>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Tulis Laporan</h3>
              <p className="step-text">
                Isi formulir pengaduan dengan jelas, pilih kategori masalah,
                cantumkan lokasi kejadian, serta lampirkan bukti jika ada.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Verifikasi & Tindak Lanjut</h3>
              <p className="step-text">
                Petugas akan memverifikasi laporan yang masuk dan meneruskannya
                ke unit terkait untuk segera ditangani.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Pantau Hingga Selesai</h3>
              <p className="step-text">
                Gunakan kode tiket laporan Anda untuk memantau perkembangan
                status penanganan dari awal hingga dinyatakan selesai.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          &copy; 2026 LaporWarga — Sistem Informasi Pengaduan Masyarakat
        </div>
      </footer>
    </div>
  );
}
