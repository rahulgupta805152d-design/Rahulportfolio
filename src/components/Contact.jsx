import { useState } from 'react'
import { GitBranch, Mail, MapPin, Phone, Send } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ type: '', text: '' })

  const handleChange = ({ target: { name, value } }) =>
    setForm((current) => ({ ...current, [name]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    if (!form.name.trim() || !emailValid || !form.subject.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please complete every field with a valid email address.' })
      return
    }
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    window.location.href = `mailto:rgupta43701@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    setStatus({ type: 'success', text: 'Your email app is opening. Send the prepared message to contact Rahul.' })
  }

  return (
    <section id="contact" className="section">
      <div className="section-container">
        <div className="section-heading reveal">
          <span>Contact Me</span>
          <h2>Let's Work Together</h2>
          <p>
            I am actively looking for entry-level opportunities in Web Development and
            Software Development. Feel free to contact me for job opportunities,
            internships and professional collaborations.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-details reveal">
            <a href="mailto:rgupta43701@gmail.com"><Mail /><span><small>Email</small>rgupta43701@gmail.com</span></a>
            <a href="tel:+918051529866"><Phone /><span><small>Phone</small>+91 8051529866</span></a>
            <div><MapPin /><span><small>Location</small>Aurangabad, Bihar, India</span></div>
            <a href="https://github.com/rahulgupta805152d-design" target="_blank" rel="noreferrer">
              <GitBranch /><span><small>GitHub Profile</small>rahulgupta805152d-design</span></a>
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label>Full Name<input name="name" value={form.name} onChange={handleChange} placeholder="Your name" /></label>
              <label>Email Address<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" /></label>
            </div>
            <label>Subject<input name="subject" value={form.subject} onChange={handleChange} placeholder="Job opportunity / Collaboration" /></label>
            <label>Message<textarea name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Write your message..." /></label>
            {status.text && <p className={`form-status ${status.type}`}>{status.text}</p>}
            <button className="button primary" type="submit"><Send size={18} /> Send Message</button>
            <small className="form-note">This form opens your email app; no message is stored on this website.</small>
          </form>
        </div>
      </div>
    </section>
  )
}
