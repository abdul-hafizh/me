import { FaBriefcase } from 'react-icons/fa6'

const experiences = [
  {
    period: '2026 - Sekarang',
    role: 'Freelance Software Developer',
    place: 'PT Snapy Digital Indonesia',
  },
  {
    period: '2024 - 2026',
    role: 'Software Developer',
    place: 'PT. Indoportal Internasional Indonesia',
  },
  {
    period: '2021 - 2023',
    role: 'Software Developer',
    place: 'PT Sucofindo',
  },
  {
    period: '2020 - 2021',
    role: 'Software Developer',
    place: 'PT Biro Klasifikasi Indonesia',
  },
  {
    period: '2018 - 2020',
    role: 'Web Developer',
    place: 'CV Devolusi, Yogyakarta',
  },
]

function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section__title">Pengalaman Kerja</h2>
      <p className="section__subtitle">Perjalanan karier saya selama ini</p>

      <div className="timeline">
        {experiences.map((exp) => (
          <div className="timeline__item" key={exp.period}>
            <div className="timeline__dot">
              <FaBriefcase />
            </div>
            <div className="timeline__content">
              <p className="timeline__period">{exp.period}</p>
              <p className="timeline__title">{exp.role}</p>
              <p className="timeline__place">{exp.place}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
