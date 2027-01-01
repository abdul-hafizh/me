import type { ReactNode } from 'react'
import { FaArrowLeft, FaEnvelope, FaShieldHalved, FaWifi } from 'react-icons/fa6'
import './privacy.css'

const APP = 'Warung Jaya Raya'
const PACKAGE = 'com.warungjayaraya.app'
const EMAIL = 'abdulha05518@gmail.com'
const UPDATED = '1 Januari 2027'

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: 'ringkasan',
    title: 'Ringkasan',
    body: (
      <p>
        {APP} adalah aplikasi pencatatan penjualan, deposit, dan kasbon warung yang bekerja{' '}
        <strong>tanpa internet</strong>. Aplikasi ini tidak memiliki akun, tidak memiliki server, dan
        tidak meminta izin akses internet. Semua catatan disimpan <strong>di HP Anda</strong>.
        Pengembang tidak menerima dan tidak dapat melihatnya. Data hanya keluar dari aplikasi kalau
        Anda sendiri yang menyimpan, membagikan, atau mengirimnya.
      </p>
    ),
  },
  {
    id: 'data',
    title: 'Data yang disimpan di HP Anda',
    body: (
      <>
        <p>Data berikut Anda isi sendiri dan disimpan di penyimpanan internal aplikasi:</p>
        <ul>
          <li>
            <strong>Identitas warung:</strong> nama Anda dan nama warung.
          </li>
          <li>
            <strong>Pelanggan:</strong> nama, nomor HP (opsional), jenis akun, batas kasbon, tanggal
            tagih, dan catatan.
          </li>
          <li>
            <strong>Transaksi:</strong> barang yang dibeli, jumlah, harga, waktu, cara bayar,
            pelanggan, dan catatan.
          </li>
          <li>
            <strong>Keuangan pelanggan:</strong> setoran deposit, pembayaran, serta sisa saldo dan
            hutang.
          </li>
          <li>
            <strong>Produk dan pengaturan:</strong> daftar harga, jadwal pengingat, dan isi pesan
            penagihan.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'penggunaan',
    title: 'Bagaimana data digunakan',
    body: (
      <ul>
        <li>Mencatat penjualan dan menghitung omzet serta kas masuk.</li>
        <li>Menghitung saldo deposit, kasbon, dan hutang tiap pelanggan.</li>
        <li>Menampilkan peringatan dan notifikasi tagihan yang jatuh tempo.</li>
        <li>Menyusun laporan serta file PDF dan CSV.</li>
        <li>Mengisi pesan pengingat WhatsApp saat Anda menekan tombolnya.</li>
      </ul>
    ),
  },
  {
    id: 'pelanggan',
    title: 'Data pelanggan Anda',
    body: (
      <p>
        Aplikasi ini dipakai untuk mencatat data orang lain, yaitu pelanggan warung Anda. Catatlah
        seperlunya, beri tahu pelanggan bila diperlukan, dan hapus datanya kalau sudah tidak
        dibutuhkan atau kalau mereka memintanya.
      </p>
    ),
  },
  {
    id: 'berbagi',
    title: 'Berbagi data dengan pihak lain',
    body: (
      <>
        <p>
          {APP} tidak memuat iklan, analitik, atau pelacak, dan tidak menjual data. Data hanya
          berpindah ke aplikasi lain atas tindakan Anda:
        </p>
        <ul>
          <li>
            <strong>Tombol Ingatkan</strong> membuka WhatsApp dengan nomor pelanggan dan pesan yang
            berisi nama, nama warung, dan nominal. Pesan baru terkirim setelah Anda menekan kirim di
            WhatsApp.
          </li>
          <li>
            <strong>Bagikan PDF</strong> menyerahkan file laporan ke aplikasi yang Anda pilih. Laporan
            dapat memuat nama pelanggan.
          </li>
        </ul>
        <p>
          Setelah itu, data mengikuti kebijakan aplikasi tujuan. Google Play sebagai tempat unduhan
          juga dapat mengumpulkan data pemasangan sesuai{' '}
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
      <>
        <ul>
          <li>
            <strong>Notifikasi</strong> (POST_NOTIFICATIONS): menampilkan pengingat tagihan. Diminta
            hanya saat Anda menyalakannya, dan bisa dimatikan kapan saja.
          </li>
          <li>
            <strong>Mulai saat HP dinyalakan</strong> (RECEIVE_BOOT_COMPLETED): memasang ulang jadwal
            pengingat setelah HP dinyalakan ulang.
          </li>
          <li>
            <strong>Getar</strong> (VIBRATE): getaran saat notifikasi muncul.
          </li>
        </ul>
        <p>
          Aplikasi tidak meminta akses ke kontak, lokasi, kamera, atau seluruh file Anda. File hanya
          dibuka atau disimpan lewat pemilih file bawaan HP.
        </p>
      </>
    ),
  },
  {
    id: 'cadangan',
    title: 'File cadangan, PDF, dan CSV',
    body: (
      <>
        <p>
          Menu Cadangkan &amp; Pulihkan dan tombol ekspor menyimpan file ke lokasi yang{' '}
          <strong>Anda pilih sendiri</strong>. File itu <strong>tidak dienkripsi</strong> dan dapat
          memuat data pelanggan. File cadangan juga memuat nomor HP. Simpan di tempat yang aman dan
          jangan bagikan ke orang yang tidak dipercaya.
        </p>
        <p>
          Kalau Anda menyimpannya di layanan seperti Google Drive, kebijakan layanan itu yang berlaku.
          Pencadangan otomatis Android ke akun Google dimatikan untuk aplikasi ini.
        </p>
      </>
    ),
  },
  {
    id: 'penghapusan',
    title: 'Penyimpanan & penghapusan data',
    body: (
      <>
        <p>Data tersimpan selama aplikasi terpasang. Anda dapat menghapusnya kapan saja:</p>
        <ul>
          <li>
            <strong>Satu pelanggan:</strong> buka halaman pelanggan, lalu tekan ikon tempat sampah.
            Data, setoran, dan pembayarannya dihapus. Catatan penjualannya tetap ada tanpa nama
            pelanggan.
          </li>
          <li>
            <strong>Satu transaksi atau produk:</strong> lewat Riwayat atau Daftar Produk.
          </li>
          <li>
            <strong>Semua data:</strong> hapus data aplikasi di Pengaturan HP, atau copot aplikasinya.
          </li>
        </ul>
        <p>
          File cadangan, PDF, dan CSV yang sudah Anda simpan di luar aplikasi harus dihapus sendiri.
          Pengembang tidak menyimpan salinan, jadi data yang terhapus tidak bisa dipulihkan tanpa file
          cadangan milik Anda.
        </p>
      </>
    ),
  },
  {
    id: 'keamanan',
    title: 'Keamanan',
    body: (
      <p>
        Data berada di penyimpanan privat aplikasi yang dilindungi sistem keamanan Android. Aplikasi
        tidak memiliki PIN sendiri, sehingga siapa pun yang memegang HP Anda dalam keadaan terbuka
        dapat melihat catatan. Gunakan kunci layar pada HP Anda.
      </p>
    ),
  },
  {
    id: 'bukan-pinjaman',
    title: 'Bukan layanan keuangan',
    body: (
      <p>
        {APP} hanya alat pencatatan. Aplikasi ini tidak memberi pinjaman, tidak memproses pembayaran,
        dan tidak menyimpan uang. Pilihan seperti QRIS, transfer, atau deposit hanyalah keterangan
        transaksi yang terjadi di luar aplikasi.
      </p>
    ),
  },
  {
    id: 'anak',
    title: 'Privasi anak',
    body: (
      <p>
        {APP} ditujukan untuk pemilik dan pengelola warung, bukan untuk anak di bawah 13 tahun.
      </p>
    ),
  },
  {
    id: 'perubahan',
    title: 'Perubahan kebijakan',
    body: (
      <p>
        Kebijakan ini dapat diperbarui jika fitur aplikasi berubah. Versi terbaru selalu tersedia di
        halaman ini dengan tanggal di bagian atas. Jika suatu saat aplikasi mulai mengumpulkan atau
        mengirim data, kebijakan ini akan diperbarui terlebih dahulu.
      </p>
    ),
  },
]

function WarungPrivacy() {
  return (
    <div className="privacy privacy--warung">
      <header className="privacy__hero">
        <a href="/" className="privacy__back">
          <FaArrowLeft /> Portfolio
        </a>
        <img src="/warungjayaraya/icon.png" alt="Logo Warung Jaya Raya" className="privacy__logo" />
        <p className="privacy__eyebrow">{APP}</p>
        <h1 className="privacy__title">Kebijakan Privasi</h1>
        <p className="privacy__meta">
          Berlaku sejak {UPDATED} &middot; Paket {PACKAGE}
        </p>
        <div className="privacy__badges">
          <span className="privacy__badge">
            <FaWifi /> Tanpa internet
          </span>
          <span className="privacy__badge">
            <FaShieldHalved /> Data hanya di HP Anda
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
            <a href={`mailto:${EMAIL}?subject=Kebijakan%20Privasi%20Warung%20Jaya%20Raya`} className="privacy__contact">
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

export default WarungPrivacy
