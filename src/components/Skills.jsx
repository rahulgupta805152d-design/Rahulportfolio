import { Braces, Cloud, Code2, Cpu, Database, Server, Wrench } from 'lucide-react'

const skillGroups = [
  { title: 'Programming Languages', icon: Braces, skills: ['Java', 'JavaScript', 'C'] },
  { title: 'Frontend Development', icon: Code2, skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js (Familiar)'] },
  { title: 'Backend Development', icon: Server, skills: ['Java Servlets', 'JDBC', 'Spring', 'Spring Boot', 'Hibernate'] },
  { title: 'Database', icon: Database, skills: ['Oracle SQL', 'Oracle Database 11g'] },
  { title: 'Other Technologies', icon: Cloud, skills: ['XML', 'JSON', 'Git', 'GitHub', 'AWS (Foundational)'] },
  { title: 'Tools & IDEs', icon: Wrench, skills: ['Eclipse', 'VS Code', 'EditPlus', 'Notepad++'] },
]

export default function Skills() {
  return (
    <section id="skills" className="section alternate">
      <div className="section-container">
        <div className="section-heading reveal">
          <span>Technical Skills</span>
          <h2>Tools I use to build and solve</h2>
        </div>
        <div className="skill-grid">
          {skillGroups.map(({ title, icon: Icon, skills }) => (
            <article className="skill-card reveal" key={title}>
              <div className="skill-icon"><Icon size={26} /></div>
              <h3>{title}</h3>
              <div className="skill-tags">
                {skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
        <div className="learning-note reveal">
          <Cpu size={20} />
          <p>Continuously improving my Java, React and database skills through practical projects.</p>
        </div>
      </div>
    </section>
  )
}
