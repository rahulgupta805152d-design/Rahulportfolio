import { ExternalLink, GitBranch } from 'lucide-react'

export default function Projects() {
  return (
    <section id="projects" className="section alternate">
      <div className="section-container">
        <div className="section-heading reveal">
          <span>Featured Project</span>
          <h2>Practical software, built with purpose</h2>
        </div>
        <article className="project-card reveal">
          <div className="project-preview" aria-label="Rooms for Rent application preview">
            <div className="browser-bar"><i /><i /><i /></div>
            <div className="preview-content">
              <span>ROOMS FOR RENT</span>
              <h3>Find your next room</h3>
              <div className="preview-search">Search location... <b>Explore</b></div>
              <div className="preview-cards"><i /><i /><i /></div>
            </div>
          </div>
          <div className="project-info">
            <span className="project-label">Academic Project</span>
            <h3>Rooms for Rent – Room Finder & Rental Management System</h3>
            <p>
              A responsive web-based rental management system that helps users find and
              explore available rooms while supporting secure account access and room management.
            </p>
            <h4>Key Features</h4>
            <ul>
              <li>User registration and login authentication</li>
              <li>Room listing management</li>
              <li>Responsive user interface</li>
              <li>Java Servlet backend with JDBC connectivity</li>
              <li>Oracle Database integration</li>
            </ul>
            <div className="tech-tags">
              {['HTML', 'CSS', 'JavaScript', 'Java Servlets', 'JDBC', 'Oracle 11g', 'Apache Tomcat'].map((tag) =>
                <span key={tag}>{tag}</span>)}
            </div>
            <div className="project-actions">
              <button className="button secondary" disabled title="Live demo URL not provided">
                <ExternalLink size={18} /> Live Demo unavailable
              </button>
              <button className="button ghost" disabled title="Repository URL not provided">
                <GitBranch size={18} /> Repository unavailable
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
