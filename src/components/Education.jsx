import { CalendarDays, GraduationCap } from 'lucide-react'

const education = [
  { degree: 'MCA – Master of Computer Applications', school: 'YBN University', year: '2026', cgpa: '7.10' },
  { degree: 'BCA – Bachelor of Computer Applications', school: 'R.L.S.Y. College (Magadh University)', year: '2024', cgpa: '7.15' },
]

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-container">
        <div className="section-heading reveal">
          <span>Education</span>
          <h2>Academic journey</h2>
        </div>
        <div className="timeline">
          {education.map((item) => (
            <article className="timeline-item reveal" key={item.degree}>
              <div className="timeline-icon"><GraduationCap size={25} /></div>
              <div className="timeline-card">
                <div className="timeline-meta">
                  <span><CalendarDays size={15} /> {item.year}</span>
                  <b>CGPA {item.cgpa}</b>
                </div>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
