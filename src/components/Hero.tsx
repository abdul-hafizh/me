import { FaEnvelope, FaInstagram, FaLocationDot } from 'react-icons/fa6'
import profilePhoto from '../assets/pp.jpg'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__photo-wrap">
          <img src={profilePhoto} alt="Abdul Hafizh" className="hero__photo" />
        </div>

        <p className="hero__eyebrow">Halo, saya</p>
        <h1 className="hero__name">Abdul Hafizh</h1>
        <p className="hero__role">Software Engineer &mdash; Full Stack Developer</p>

        <p className="hero__desc">
          Berpengalaman membangun aplikasi web dan mobile end-to-end, dari e‑commerce
          produk 3D, OCR, dan RFID sampai pencarian berbasis gambar. Terbiasa
          mengintegrasikan pembayaran, pengiriman, notifikasi, dan AI.
        </p>

        <div className="hero__meta">
          <span>
            <FaLocationDot /> Jakarta, Indonesia
          </span>
        </div>

        <div className="hero__actions">
          <a href="#contact" className="btn btn--primary">
            <FaEnvelope /> Hubungi Saya
          </a>
          <a
            href="https://instagram.com/_abdulhafizh"
            target="_blank"
            rel="noreferrer"
            className="btn btn--ghost"
          >
            <FaInstagram /> @_abdulhafizh
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
