import {
  FaBed,
  FaCakeCandles,
  FaGamepad,
  FaLocationDot,
  FaPlane,
  FaUtensils,
} from 'react-icons/fa6'

const facts = [
  { icon: <FaCakeCandles />, label: 'Tempat & Tahun Lahir', value: 'Jakarta, 1993' },
  { icon: <FaLocationDot />, label: 'Domisili', value: 'Jakarta' },
]

const hobbies = [
  { icon: <FaPlane />, label: 'Traveling' },
  { icon: <FaUtensils />, label: 'Wisata Kuliner' },
  { icon: <FaBed />, label: 'Staycation' },
  { icon: <FaGamepad />, label: 'Gaming' },
]

function About() {
  return (
    <section id="about" className="section">
      <h2 className="section__title">Tentang Saya</h2>
      <p className="section__subtitle">Sedikit cerita tentang latar belakang saya</p>

      <div className="about__grid">
        {facts.map((fact) => (
          <div className="about__card" key={fact.label}>
            <div className="about__icon">{fact.icon}</div>
            <div>
              <p className="about__label">{fact.label}</p>
              <p className="about__value">{fact.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="about__hobbies">
        <p className="about__label about__label--center">Hobi</p>
        <div className="chip-row">
          {hobbies.map((hobby) => (
            <span className="chip" key={hobby.label}>
              {hobby.icon} {hobby.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
