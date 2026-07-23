import { FaEnvelope, FaInstagram } from 'react-icons/fa6'

function Contact() {
  return (
    <section id="contact" className="section section--contact">
      <h2 className="section__title">Hubungi Saya</h2>
      <p className="section__subtitle">
        Terbuka untuk kolaborasi, peluang kerja, atau sekadar berdiskusi seputar teknologi
      </p>

      <div className="contact__cards">
        <a href="mailto:abdulha05518@gmail.com" className="contact__card">
          <FaEnvelope className="contact__icon" />
          <div>
            <p className="contact__label">Email</p>
            <p className="contact__value">abdulha05518@gmail.com</p>
          </div>
        </a>

        <a
          href="https://instagram.com/_abdulhafizh"
          target="_blank"
          rel="noreferrer"
          className="contact__card"
        >
          <FaInstagram className="contact__icon" />
          <div>
            <p className="contact__label">Instagram</p>
            <p className="contact__value">@_abdulhafizh</p>
          </div>
        </a>
      </div>

      <footer className="footer">
        &copy; {new Date().getFullYear()} Abdul Hafizh. All rights reserved.
      </footer>
    </section>
  )
}

export default Contact
