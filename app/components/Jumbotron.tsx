"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./Jumbotron.css";

const SLIDES = [
  {
    id: "slide-1",
    src: "/image1.jpg",
    alt: "Slide 1",
    caption: "Pelaporan cepat untuk fasilitas & lingkungan sekitar",
  },
  {
    id: "slide-2",
    src: "/image2.jpg",
    alt: "Slide 2",
    caption: "Verifikasi laporan dan koordinasi tindak lanjut",
  },
  {
    id: "slide-3",
    src: "/image3.jpg",
    alt: "Slide 3",
    caption: "Pantau status penanganan hingga selesai ditindaklanjuti",
  },
];

export default function Jumbotron() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev + 1 >= SLIDES.length) {
          return 0;
        }
        return prev + 1;
      });
    }, 4000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const activeSlide = SLIDES[currentIndex];

  return (
    <section className="jumbotron">
      <div className="jumbotron-container">
        <div>
          <span className="jumbotron-badge">
            Layanan Aspirasi & Pengaduan Masyarakat
          </span>
          <h1 className="jumbotron-title">
            Suara Anda Penting untuk{" "}
            <span className="jumbotron-highlight">Lingkungan Lebih Baik</span>
          </h1>
          <p className="jumbotron-desc">
            Laporkan kerusakan fasilitas umum, masalah kebersihan, ketertiban,
            atau kendala pelayanan publik di wilayah Anda secara jelas, mudah,
            dan terpantau.
          </p>
          <div className="jumbotron-actions">
            <Link href="/lapor" className="btn-lapor">
              Buat Pengaduan
            </Link>
            <Link href="/cek-status" className="btn-lacak">
              Lacak Status Laporan
            </Link>
          </div>
        </div>

        <div className="jumbotron-media">
          <div className="jumbotron-image-wrapper">
            <img
              key={activeSlide.id}
              src={activeSlide.src}
              alt={activeSlide.alt}
              className="jumbotron-image"
            />
          </div>

          <div className="jumbotron-caption">
            <span className="caption-text">
              {currentIndex + 1}/{SLIDES.length} — {activeSlide.caption}
            </span>
            <div className="slider-dots" aria-label="Pilih gambar jumbotron">
              {SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  className={`slider-dot ${
                    index === currentIndex ? "active" : ""
                  }`}
                  aria-label={`Gambar ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
