import type { ReactNode } from 'react'
import { FaCubes, FaDatabase, FaFlask, FaRobot } from 'react-icons/fa6'
import {
  SiCodeigniter,
  SiDocker,
  SiExpress,
  SiFlutter,
  SiGithub,
  SiKotlin,
  SiLaravel,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiVite,
} from 'react-icons/si'

type Skill = { icon: ReactNode; label: string; caption?: string }

const skills: Skill[] = [
  { icon: <SiCodeigniter />, label: 'CodeIgniter' },
  { icon: <SiLaravel />, label: 'Laravel' },
  { icon: <SiExpress />, label: 'Express.js' },
  { icon: <SiNextdotjs />, label: 'Next.js' },
  { icon: <SiReact />, label: 'React.js' },
  { icon: <SiVite />, label: 'Vite.js' },
  { icon: <SiFlutter />, label: 'Flutter' },
  { icon: <SiKotlin />, label: 'Kotlin' },
  { icon: <FaDatabase />, label: 'SQL Server' },
  { icon: <SiPostgresql />, label: 'PostgreSQL' },
  { icon: <FaCubes />, label: 'Microservices' },
  {
    icon: <FaRobot />,
    label: 'AI Integration',
    caption: 'Claude, Gemini, ChatGPT, Meshy',
  },
  { icon: <SiGithub />, label: 'GitHub' },
  { icon: <SiDocker />, label: 'Docker' },
]

const tools: Skill[] = [{ icon: <FaFlask />, label: 'TestSpriteAI', caption: 'Testing' }]

function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section__title">Skill &amp; Tools</h2>
      <p className="section__subtitle">Teknologi yang biasa saya gunakan sehari-hari</p>

      <div className="skills__grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.label}>
            <div className="skill-card__icon">{skill.icon}</div>
            <p className="skill-card__label">{skill.label}</p>
            {skill.caption && <p className="skill-card__caption">{skill.caption}</p>}
          </div>
        ))}
      </div>

      <p className="section__subtitle section__subtitle--tools">Testing Tool</p>
      <div className="skills__grid skills__grid--tools">
        {tools.map((tool) => (
          <div className="skill-card" key={tool.label}>
            <div className="skill-card__icon">{tool.icon}</div>
            <p className="skill-card__label">{tool.label}</p>
            {tool.caption && <p className="skill-card__caption">{tool.caption}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
