import type { ReactNode } from 'react'
import { FaArrowLeft, FaEnvelope, FaShieldHalved, FaWifi } from 'react-icons/fa6'
import './privacy.css'

const APP = 'Gymin'
const PACKAGE = 'com.abdulhafizh.gymin'
const EMAIL = 'abdulha05518@gmail.com'
const UPDATED = '6 Oktober 2026'

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: 'ringkasan',
    title: 'Ringkasan',
    body: (
      <>
        <p>
          {APP} adalah aplikasi latihan di rumah yang bekerja <strong>sepenuhnya offline</strong>.
          Aplikasi ini tidak memiliki akun, tidak memiliki server, dan tidak meminta izin akses
          internet. Semua data yang kamu masukkan disimpan <strong>hanya di perangkatmu</strong> dan
          tidak pernah dikirim, dijual, atau dibagikan kepada siapa pun, termasuk kepada pengembang.
        </p>
      </>
    ),
  },
  {
    id: 'data',
    title: 'Data yang disimpan di perangkatmu',
    body: (
      <>
        <p>
          Agar fitur aplikasi berfungsi, {APP} menyimpan data berikut di database lokal (SQLite)
          di penyimpanan internal aplikasi:
        </p>
        <ul>
          <li>
            <strong>Profil:</strong> nama panggilan, jenis kelamin, tahun lahir (dari umur), tinggi
            badan, berat badan, level latihan, tujuan, dan jumlah hari latihan per minggu.
          </li>
          <li>
            <strong>Informasi kesehatan:</strong> riwayat cedera atau kondisi (misalnya lutut,
            punggung bawah, bahu, pergelangan tangan, tekanan darah tinggi) dan laporan nyeri setelah
            latihan. Data ini hanya dipakai untuk menyaring gerakan yang berisiko.
          </li>
          <li>
            <strong>Aktivitas latihan:</strong> target otot, program latihan, riwayat sesi, jumlah
            repetisi/durasi tiap set, penilaian tingkat kesulitan, catatan, dan hasil tes kekuatan.
          </li>
          <li>
            <strong>Pengukuran tubuh &amp; foto progres:</strong> berat badan, lingkar tubuh, dan foto
            yang kamu pilih atau ambil sendiri. Foto disalin ke folder privat aplikasi.
          </li>
          <li>
            <strong>Nutrisi:</strong> centang menu makan harian dan catatan minum air.
          </li>
          <li>
            <strong>Pengaturan:</strong> jadwal pengingat, pengaturan suara, pencapaian, dan level.
          </li>
        </ul>
        <p>
          Semua data di atas kamu isi sendiri secara sukarela dan dapat diubah kapan saja dari
          dalam aplikasi.
        </p>
      </>
    ),
  },
  {
    id: 'penggunaan',
    title: 'Bagaimana data digunakan',
    body: (
      <ul>
        <li>Menyusun program latihan otomatis sesuai target, level, dan riwayat cedera.</li>
        <li>Menyesuaikan tingkat kesulitan gerakan berdasarkan penilaian setelah latihan.</li>
        <li>Menghitung perkiraan kebutuhan kalori, protein, dan air harian.</li>
        <li>Menampilkan riwayat, grafik perkembangan, level, dan pencapaian.</li>
        <li>Menjadwalkan pengingat latihan dan minum air.</li>
      </ul>
    ),
  },
  {
    id: 'berbagi',
    title: 'Berbagi data dengan pihak ketiga',
    body: (
      <>
        <p>
          {APP} <strong>tidak membagikan data apa pun</strong> kepada pihak ketiga. Aplikasi ini
          tidak memuat iklan, analitik, pelacak, maupun layanan login. Karena tidak meminta izin
          internet, aplikasi secara teknis tidak dapat mengirim data keluar dari perangkat.
        </p>
        <p>
          Catatan: Google Play sebagai platform distribusi dapat mengumpulkan data instalasi sesuai{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Kebijakan Privasi Google
          </a>
          , di luar kendali aplikasi ini.
        </p>
      </>
    ),
  },
  {
    id: 'izin',
    title: 'Izin yang digunakan',
    body: (
      <ul>
        <li>
          <strong>Notifikasi</strong> (POST_NOTIFICATIONS): menampilkan pengingat latihan dan minum
          air. Kamu dapat menolak atau mematikannya kapan saja.
        </li>
        <li>
          <strong>Mulai saat perangkat dinyalakan</strong> (RECEIVE_BOOT_COMPLETED): menjadwalkan
          ulang pengingat setelah perangkat di-restart.
        </li>
        <li>
          <strong>Getar</strong> (VIBRATE): penanda pergantian gerakan saat latihan.
        </li>
        <li>
          <strong>Kamera &amp; galeri:</strong> hanya dibuka melalui pemilih bawaan sistem ketika kamu
          menekan tombol tambah foto progres. Aplikasi tidak mengakses foto lain.
        </li>
      </ul>
    ),
  },
  {
    id: 'suara',
    title: 'Suara panduan (Text-to-Speech)',
    body: (
      <p>
        Panduan suara memakai mesin Text-to-Speech bawaan perangkatmu. Teks yang diucapkan hanya
        berupa instruksi latihan (misalnya nama gerakan dan hitungan), bukan data pribadi. Mesin
        Text-to-Speech disediakan oleh sistem operasi atau penyedia yang kamu pilih di pengaturan
        perangkat dan tunduk pada kebijakan mereka. Fitur ini dapat dimatikan di menu Profil.
      </p>
    ),
  },
  {
    id: 'backup',
    title: 'Backup & restore',
    body: (
      <p>
        Fitur backup membuat salinan database ke lokasi yang <strong>kamu pilih sendiri</strong>.
        File backup tidak dienkripsi dan tidak menyertakan foto progres. Simpan file tersebut di
        tempat yang aman dan jangan bagikan kepada orang lain. Restore akan mengganti seluruh data
        di aplikasi dengan isi file backup.
      </p>
    ),
  },
  {
    id: 'penghapusan',
    title: 'Penyimpanan & penghapusan data',
    body: (
      <>
        <p>Data tersimpan selama aplikasi terpasang. Kamu dapat menghapusnya kapan saja dengan:</p>
        <ul>
          <li>
            Menu <strong>Profil → Hapus semua data</strong> di dalam aplikasi, atau
          </li>
          <li>Menghapus data aplikasi / uninstall {APP} dari perangkat.</li>
        </ul>
        <p>
          Karena pengembang tidak menyimpan salinan data apa pun, data yang sudah dihapus tidak
          dapat dipulihkan kecuali kamu memiliki file backup sendiri.
        </p>
      </>
    ),
  },
  {
    id: 'keamanan',
    title: 'Keamanan',
    body: (
      <p>
        Data disimpan di penyimpanan privat aplikasi yang tidak dapat diakses aplikasi lain dan
        dilindungi oleh sistem keamanan serta enkripsi perangkat Android. Kami menyarankan
        menggunakan kunci layar pada perangkatmu.
      </p>
    ),
  },
  {
    id: 'anak',
    title: 'Privasi anak',
    body: (
      <p>
        {APP} tidak ditujukan untuk anak di bawah 13 tahun. Pengguna di bawah 18 tahun sebaiknya
        menggunakan aplikasi dengan pendampingan orang tua dan berkonsultasi dengan dokter atau ahli
        gizi sebelum mengikuti panduan latihan maupun makan.
      </p>
    ),
  },
  {
    id: 'medis',
    title: 'Bukan nasihat medis',
    body: (
      <p>
        Program latihan dan panduan makan di {APP} bersifat umum dan bukan pengganti saran tenaga
        medis profesional. Jika kamu memiliki kondisi medis seperti penyakit jantung, hipertensi,
        diabetes, cedera berat, atau sedang hamil/menyusui, konsultasikan dengan dokter sebelum
        memulai.
      </p>
    ),
  },
  {
    id: 'perubahan',
    title: 'Perubahan kebijakan',
    body: (
      <p>
        Kebijakan ini dapat diperbarui jika fitur aplikasi berubah. Versi terbaru selalu tersedia di
        halaman ini dengan tanggal pembaruan di bagian atas. Jika suatu saat aplikasi mulai
        mengumpulkan atau mengirim data, kebijakan ini akan diperbarui terlebih dahulu.
      </p>
    ),
  },
]

function GyminPrivacy() {
  return (
    <div className="privacy">
      <header className="privacy__hero">
        <a href="/" className="privacy__back">
          <FaArrowLeft /> Portfolio
        </a>
        <img src="/gymin/icon.png" alt="Logo Gymin" className="privacy__logo" />
        <p className="privacy__eyebrow">{APP}</p>
        <h1 className="privacy__title">Kebijakan Privasi</h1>
        <p className="privacy__meta">
          Berlaku sejak {UPDATED} &middot; Paket {PACKAGE}
        </p>
        <div className="privacy__badges">
          <span className="privacy__badge">
            <FaWifi /> 100% offline
          </span>
          <span className="privacy__badge">
            <FaShieldHalved /> Data tidak dibagikan
          </span>
        </div>
      </header>

      <main className="privacy__layout">
        <nav className="privacy__toc" aria-label="Daftar isi">
          <p className="privacy__toc-title">Daftar isi</p>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
            <li>
              <a href="#kontak">Kontak</a>
            </li>
          </ol>
        </nav>

        <article className="privacy__content">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="privacy__section">
              <h2>
                <span className="privacy__num">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}

          <section id="kontak" className="privacy__section">
            <h2>
              <span className="privacy__num">{String(sections.length + 1).padStart(2, '0')}</span>
              Kontak
            </h2>
            <p>
              Jika ada pertanyaan, permintaan, atau masukan terkait kebijakan privasi ini, hubungi
              pengembang:
            </p>
            <a href={`mailto:${EMAIL}?subject=Kebijakan%20Privasi%20Gymin`} className="privacy__contact">
              <FaEnvelope />
              <div>
                <span className="privacy__contact-label">Abdul Hafizh &middot; Pengembang</span>
                <span className="privacy__contact-value">{EMAIL}</span>
              </div>
            </a>
          </section>
        </article>
      </main>

      <footer className="footer privacy__footer">
        &copy; {new Date().getFullYear()} Abdul Hafizh. {APP} &middot; Kebijakan Privasi
      </footer>
    </div>
  )
}

export default GyminPrivacy
