import { FaGraduationCap } from 'react-icons/fa6'

const educations = [
  {
    year: '2025',
    degree: 'S2 - Magister Ilmu Komputer',
    place: 'Universitas Budi Luhur',
  },
  {
    year: '2019',
    degree: 'S1 - Sistem Informasi',
    place: 'Universitas Teknologi Digital Indonesia (UTDI)',
  },
  {
    year: '2016',
    degree: 'D3 - Manajemen Informatika',
    place: 'STMIK AKAKOM (kini UTDI)',
  },
  {
    year: '2013',
    degree: 'SMK',
    place: 'SMK N 1 Pedan',
  },
  {
    year: '2010',
    degree: 'SMP',
    place: 'SMP N 3 Cawas',
  },
  {
    year: '2006',
    degree: 'SD',
    place: 'SD IT AR RIDHO',
  },
]

function Education() {
  return (
    <section id="education" className="section">
      <h2 className="section__title">Pendidikan</h2>
      <p className="section__subtitle">Riwayat pendidikan formal saya</p>

      <div className="timeline">
        {educations.map((edu) => (
          <div className="timeline__item" key={edu.year + edu.degree}>
            <div className="timeline__dot">
              <FaGraduationCap />
            </div>
            <div className="timeline__content">
              <p className="timeline__period">Lulus {edu.year}</p>
              <p className="timeline__title">{edu.degree}</p>
              <p className="timeline__place">{edu.place}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education
