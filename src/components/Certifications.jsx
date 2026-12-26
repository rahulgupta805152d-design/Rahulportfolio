import { Award, FileText } from 'lucide-react'

const certificates = [
  'Java Programming for Beginners',
  'OOPs in Java',
  'Introduction to Front End Development',
  'AWS for Beginners',
]

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="section-container">
        <div className="section-heading reveal">
          <span>Training & Certifications</span>
          <h2>Learning that strengthens my foundation</h2>
        </div>
        <div className="certificate-grid">
          {certificates.map((name) => (
            <article className="certificate-card reveal" key={name}>
              <div className="certificate-art"><Award size={38} /><span>SIMPLILEARN</span></div>
              <div>
                <h3>{name}</h3>
                <p>Certificate by Simplilearn</p>
                <button disabled title="Certificate verification link not provided">
                  <FileText size={16} /> View Certificate unavailable
                </button>
              </div>
            </article>
          ))}
          <article className="certificate-card reveal">
            <div className="certificate-art"><Award size={38} /><span>CODE I TECHNOLOGY</span></div>
            <div>
              <h3>C Programming Language (6 Months)</h3>
              <p>Code I Technology, Aurangabad, Bihar</p>
              <button disabled title="Certificate image not provided">
                <FileText size={16} /> View Certificate unavailable
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
