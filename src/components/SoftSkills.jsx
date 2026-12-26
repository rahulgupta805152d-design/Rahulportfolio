import { Brain, MessageCircle, RefreshCw, Users, Zap, Puzzle } from 'lucide-react'

const skills = [
  [Puzzle, 'Problem Solving'], [Brain, 'Logical Thinking'], [MessageCircle, 'Communication'],
  [Users, 'Team Collaboration'], [RefreshCw, 'Adaptability'], [Zap, 'Quick Learning'],
]

export default function SoftSkills() {
  return (
    <section id="soft-skills" className="section alternate">
      <div className="section-container">
        <div className="section-heading reveal">
          <span>Soft Skills</span>
          <h2>How I work with people and ideas</h2>
        </div>
        <div className="soft-grid">
          {skills.map(([Icon, name]) => (
            <article className="soft-card reveal" key={name}><Icon size={28} /><span>{name}</span></article>
          ))}
        </div>
      </div>
    </section>
  )
}
