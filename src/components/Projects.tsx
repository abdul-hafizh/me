import type { ReactNode } from 'react'
import {
  FaCreditCard,
  FaCube,
  FaFileLines,
  FaImage,
  FaTags,
  FaTruckFast,
} from 'react-icons/fa6'
import { SiFirebase, SiGoogleplay, SiTelegram } from 'react-icons/si'

type Project = {
  icon: ReactNode
  title: string
  desc: string
  features?: { icon: ReactNode; label: string }[]
}

const projects: Project[] = [
  {
    icon: <FaCube />,
    title: 'E-Commerce Produk 3D',
    desc: 'Platform jual beli produk 3 dimensi, dari pembayaran dan pengiriman sampai rilis aplikasinya di Play Store.',
    features: [
      { icon: <FaCreditCard />, label: 'Pembayaran DOKU' },
      { icon: <FaTruckFast />, label: 'Pengiriman Biteship' },
      { icon: <SiGoogleplay />, label: 'Google Play Billing' },
      { icon: <SiFirebase />, label: 'Notifikasi Firebase' },
      { icon: <SiTelegram />, label: 'Pesan lewat bot Telegram' },
    ],
  },
  {
    icon: <FaImage />,
    title: 'Smart Search',
    desc: 'Pencarian data berdasarkan gambar. Pengguna mengunggah foto, lalu sistem menampilkan data yang sesuai.',
  },
  {
    icon: <FaFileLines />,
    title: 'OCR Penghitungan Mesin',
    desc: 'Membaca teks dan angka dari gambar dengan OCR untuk menghitung mesin.',
  },
  {
    icon: <FaTags />,
    title: 'Sistem RFID',
    desc: 'Identifikasi dan pendataan otomatis lewat tag RFID.',
  },
]

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section__title">Proyek</h2>
      <p className="section__subtitle">Beberapa proyek yang pernah saya kerjakan</p>

      <div className="projects__grid">
        {projects.map((project) => (
          <article
            className={`project-card ${project.features ? 'project-card--wide' : ''}`}
            key={project.title}
          >
            <div className="about__icon">{project.icon}</div>
            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__desc">{project.desc}</p>
            {project.features && (
              <ul className="project-card__features">
                {project.features.map((feature) => (
                  <li key={feature.label}>
                    {feature.icon} {feature.label}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
