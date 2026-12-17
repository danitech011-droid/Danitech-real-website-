import { useState } from 'react'
import { Link } from 'react-router-dom'
import { addInquiry } from './inbox'

const points = [
  ['Flexible', 'Designed to adapt to different organisations, workflows, team sizes and HR needs.'],
  ['Affordable', 'Competitive pricing that makes professional HR technology accessible to SMEs and growing businesses.'],
  ['Simple', 'Clean interfaces for administrators and employees, without unnecessary complexity.'],
  ['Responsive', 'Works across phones, tablets and computers, so HR is not tied to an office.'],
  ['Connected', 'Recruitment, employees, attendance, KPI, performance, leave and payroll in one platform.'],
  ['Local', 'Built with the realities of Nigerian and growing African businesses in mind.'],
  ['Scalable', 'Start with what you need and grow with the platform.']
]

export default function DowealthHR() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    size: '1–10',
    contact: 'WhatsApp',
    message: ''
  })

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.company.trim()) {
      setError('Name, organisation and email are required.')
      return
    }
    addInquiry({
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      service: 'DowealthHRMS',
      budget: form.size,
      message: `Preferred contact: ${form.contact}\nOrganisation size: ${form.size}\n\n${form.message}`
    })
    setSent(true)
    setError('')
  }

  return (
    <main className="hr-page">
      <header className="hr-top">
        <Link to="/">← Dani-Tech</Link>
        <span>Coming soon</span>
      </header>
      <section className="hr-hero">
        <img src="/images/dowealth-hr.jpg" alt="DowealthHR" />
        <div>
          <p className="kicker">Dowealth Training & Consulting · built with Dani-Tech</p>
          <h1>DowealthHRMS</h1>
          <p className="lede">Simplifying HR. Empowering People. Enabling Better Business.</p>
          <p>A flexible, affordable and responsive HR platform that connects people, processes and performance in one simple system. Practical for the realities of local business.</p>
          <div className="hero-actions">
            <a className="solid" href="#interest">Register interest</a>
            <a className="ghost" href="#why">See how it stands out</a>
          </div>
        </div>
      </section>

      <section className="section hr-letter">
        <p className="kicker">Read the announcement</p>
        <h2>Olushola Ayanwale</h2>
        <p className="role">CEO, Dowealth Training & Consulting</p>
        <p>Dear CEOs, Business Owners and Distinguished Business Leaders,</p>
        <p>Thank you for being here with us. For many of you, our paths have crossed through business discussions, training, consulting, or services rendered to your organisations. We appreciate the trust built over time.</p>
        <p>Today I am introducing DowealthHRMS — our Human Resources Management System for managing workforce and HR workflows from one streamlined platform. It is practical, efficient, scalable and affordable, shaped for Nigerian and growing African businesses.</p>
        <p>HR technology should not be complicated or unnecessarily expensive. It should be accessible, relevant and genuinely useful. That is what we are building.</p>
        <p>DowealthHRMS is coming soon. We would love for your organisation to be among the first to manage people in a smarter way.</p>
        <p><strong>Dowealth Training & Consulting</strong><br />Building People. Empowering Organisations.</p>
      </section>

      <section className="section" id="why">
        <div className="section-copy">
          <p className="kicker">Why DowealthHRMS</p>
          <h2>How it stands out.</h2>
        </div>
        <div className="card-grid">
          {points.map(([title, text]) => (
            <article className="pretty-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact" id="interest">
        <div>
          <p className="kicker">Coming soon</p>
          <h2>Register your organisation’s interest.</h2>
          <p>Send your details and we will receive them and get back to your organisation.</p>
          <p>consult@dowealthtrainconsulting.com<br />+234 803 850 6494</p>
        </div>
        <form onSubmit={submit}>
          <label>Full name<input value={form.name} onChange={set('name')} placeholder="Your name" /></label>
          <label>Organisation<input value={form.company} onChange={set('company')} placeholder="Organisation name" /></label>
          <label>Email<input value={form.email} onChange={set('email')} placeholder="you@company.com" /></label>
          <label>Phone<input value={form.phone} onChange={set('phone')} placeholder="+234…" /></label>
          <div className="two">
            <label>Organisation size
              <select value={form.size} onChange={set('size')}>
                {['1–10', '11–50', '51–200', '200+'].map((size) => <option key={size}>{size}</option>)}
              </select>
            </label>
            <label>Preferred contact
              <select value={form.contact} onChange={set('contact')}>
                {['WhatsApp', 'Phone', 'Email'].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <label>Message<textarea rows="4" value={form.message} onChange={set('message')} placeholder="What would you like from DowealthHRMS?" /></label>
          {error && <p className="form-note err">{error}</p>}
          {sent && <p className="form-note ok">Received. We will get back to you.</p>}
          <button className="solid" type="submit">Register interest</button>
        </form>
      </section>
    </main>
  )
}
