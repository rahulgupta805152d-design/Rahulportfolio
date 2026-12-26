import { Award, Database, GraduationCap, Layers3, Terminal } from 'lucide-react'

const highlights = [
  [GraduationCap, 'MCA Graduate', '2026'],
  [Terminal, 'Java Backend', 'Knowledge'],
  [Layers3, 'Responsive Web', 'Development'],
  [Database, 'Oracle Database', '11g'],
  [Award, 'Academic Project', 'Experience'],
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-container">
        <div className="section-heading reveal">
          <span>About Me</span>
          <h2>Curious developer. Practical problem solver.</h2>
        </div>
        <div className="about-grid">
          <div className="about-copy reveal">
            <p>
              I am a recently graduated MCA student (2026) and an aspiring Junior Software
              Developer with a strong interest in web development and software engineering.
            </p>
            <p>
              I have academic project experience in Java, Java Servlets, JDBC and Oracle
              Database 11g. I enjoy creating responsive and user-friendly web applications
              using HTML, CSS and JavaScript.
            </p>
            <p>
              I developed backend functionality and database integration for my academic
              project, Rooms for Rent Management System. I am passionate about learning new
              technologies and building practical software solutions.
            </p>
          </div>
          <div className="highlight-grid reveal">
            {highlights.map(([Icon, title, detail]) => (
              <article className="highlight-card" key={title}>
                <Icon size={24} />
                <div><strong>{title}</strong><span>{detail}</span></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
