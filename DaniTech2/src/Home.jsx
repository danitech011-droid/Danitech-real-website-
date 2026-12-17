import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { budgetOptions, contacts, faqs, leaders, partners, process, projects, serviceOptions, services, testimonials } from './data'
import { addInquiry } from './inbox'
import { Icon, aboutIcons, serviceIcons } from './icons'
import ClimaxChat from './ClimaxChat'
import { loadControls, trackVisit } from './site'

const bi = {
  Instagram: 'bi-instagram',
  Facebook: 'bi-facebook',
  X: 'bi-twitter-x',
  Telegram: 'bi-telegram',
  WhatsApp: 'bi-whatsapp',
  Email: 'bi-envelope-fill',
  Phone: 'bi-telephone-fill'
}

const footerSocials = [
  ['Instagram', 'https://www.instagram.com/danielhenry7473'],
  ['Facebook', 'https://www.facebook.com/daniel.oloruntoba.505'],
  ['X', 'https://x.com/Oloruntoba95970'],
  ['Telegram', 'https://t.me/danitech01'],
  ['WhatsApp', 'https://wa.me/2349128802572']
]

function ClientReel() {
  const [index, setIndex] = useState(0)
  const [holding, setHolding] = useState(false)
  const count = testimonials.length

  useEffect(() => {
    if (holding) return undefined
    const timer = setInterval(() => setIndex((current) => (current + 1) % count), 5000)
    return () => clearInterval(timer)
  }, [holding, count])

  const item = testimonials[index]
  const hold = (value) => () => setHolding(value)

  return (
    <div
      className="reel"
      onPointerDown={hold(true)}
      onPointerUp={hold(false)}
      onPointerCancel={hold(false)}
      onPointerLeave={hold(false)}
    >
      <blockquote key={item.name} className="reel-card">
        <span className="quote-mark">“</span>
        <p>{item.quote}</p>
        <footer>
          <img src={item.logo} alt="" />
          <span><strong>{item.name}</strong>{item.role}</span>
        </footer>
      </blockquote>
      <div className="stage-nav">
        <button type="button" onClick={() => setIndex((current) => (current - 1 + count) % count)} aria-label="Previous client"><Icon name="arrow" /></button>
        <span>{holding ? 'Holding' : 'Changes every 5 seconds'}</span>
        <button type="button" className="next" onClick={() => setIndex((current) => (current + 1) % count)} aria-label="Next client"><Icon name="arrow" /></button>
      </div>
    </div>
  )
}

const nav = [
  ['Home', '#top', 'home'],
  ['About', '#about', 'eye'],
  ['Services', '#services', 'code'],
  ['Projects', '#work', 'spark'],
  ['AI Lab', '#lab', 'bot'],
  ['Robotics', '#pivot-2027', 'drone'],
  ['Leadership', '#leadership', 'target'],
  ['Clients', '#partners', 'share']
]

export default function Home() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  const [menu, setMenu] = useState(false)
  const [activeNav, setActiveNav] = useState('#about')
  const [openService, setOpenService] = useState(0)
  const [project, setProject] = useState(null)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const [showDrone, setShowDrone] = useState(() => loadControls().showDrone !== false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: serviceOptions[0],
    budget: budgetOptions[4],
    message: ''
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('danitech-theme', theme)
  }, [theme])

  useEffect(() => {
    trackVisit()
    const sync = () => {
      setShowDrone(loadControls().showDrone !== false)
    }
    sync()
    window.addEventListener('danitech-controls', sync)
    return () => window.removeEventListener('danitech-controls', sync)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menu])

  useEffect(() => {
    const onScroll = () => {
      let current = '#about'
      nav.forEach(([, href]) => {
        const section = document.querySelector(href)
        if (section && section.getBoundingClientRect().top < 160) current = href
      })
      setActiveNav(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const setField = (key) => (event) => {
    setSent(false)
    setError('')
    setForm((current) => ({ ...current, [key]: event.target.value }))
  }

  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Name, email and a message are required.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    addInquiry(form)
    setSent(true)
    setForm({ name: '', email: '', phone: '', company: '', service: serviceOptions[0], budget: budgetOptions[4], message: '' })
  }

  return (
    <div>
      <header className="nav">
        <div className="nav-bar glass">
          <a className="brand" href="#top">
            <img src="/images/logo.jpg" alt="Dani-Tech" />
            <span>
              <strong>Dani-Tech</strong>
              <em>Innovation & Solutions</em>
            </span>
          </a>
          <nav className="desk-nav" aria-label="Primary">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className={activeNav === href ? 'on' : ''}>{label}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="icon-btn" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <a className="solid desk-only" href="#contact">Contact Us →</a>
            <button className="icon-btn menu-toggle" type="button" onClick={() => setMenu(true)} aria-label="Open menu">
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <>
          <button className="drawer-backdrop" type="button" aria-label="Close menu" onClick={() => setMenu(false)} />
          <aside className="drawer">
            <div className="drawer-head">
              <strong>Dani-Tech</strong>
              <button className="icon-btn" type="button" onClick={() => setMenu(false)} aria-label="Close menu"><Icon name="close" /></button>
            </div>
            <nav>
              {nav.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>
              ))}
              <Link to="/dowealth-hr" onClick={() => setMenu(false)}>DowealthHRMS</Link>
            </nav>
            <a className="solid" href="#contact" onClick={() => setMenu(false)}>Contact Us →</a>
          </aside>
        </>
      )}

      <main id="top">
        <section className="hero">
          <div className="orb orb-a" />
          <div className="orb orb-b" />
          <div className="rise">
            <p className="kicker"><span className="ping" /> Nigeria · AI, software, robotics</p>
            <h1>Technology with a <span className="grad">point of view.</span></h1>
            <p className="lede">
              Dani-Tech designs and builds software, intelligent systems and brand work for companies that intend to still matter in ten years.
            </p>
            <div className="hero-actions">
              <a className="solid" href="#work">See the work <Icon name="arrow" /></a>
              <a className="ghost" href="#contact">Talk to the team</a>
            </div>
          </div>
          <aside className="hero-panel rise delay">
            <div className="panel-top">
              <img src="/images/logo.jpg" alt="" />
              <p>Building tomorrow’s technology today.</p>
            </div>
            <ul>
              <li><span className="icon-badge"><Icon name="spark" /></span><b>50+</b><span>projects in motion</span></li>
              <li><span className="icon-badge"><Icon name="bot" /></span><b>6</b><span>products in the studio</span></li>
              <li><span className="icon-badge"><Icon name="target" /></span><b>2026</b><span>built for what is next</span></li>
            </ul>
          </aside>
        </section>

        <section className="section" id="about">
          <div className="section-copy">
            <p className="kicker">About</p>
            <h2>Innovation, engineered with intent.</h2>
            <p>We are a technology company in Nigeria. The work covers software, AI, robotics and the digital presence a serious business needs.</p>
          </div>
          <div className="trio">
            {[
              ['Mission', 'Engineer technology that solves a real problem and leaves people more capable than they were.'],
              ['Vision', 'AI, robotics and software as a quiet extension of how a business and a creator already work.'],
              ['Method', 'Research, prototype, ship. Craft and accountability stay in the room the whole time.']
            ].map(([title, text], index) => (
              <article className="pretty-card" key={title} style={{ animationDelay: `${index * 80}ms` }}>
                <span className="icon-badge"><Icon name={aboutIcons[index]} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-copy">
            <p className="kicker">Services</p>
            <h2>What we take responsibility for.</h2>
          </div>
          <div className="card-grid">
            {services.map((service, index) => (
              <article className="pretty-card service-card" key={service.title}>
                <div className="card-top">
                  <span className="icon-badge"><Icon name={serviceIcons[index]} /></span>
                  <span className="num">0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{openService === index ? service.detail : service.summary}</p>
                <button className="text-btn" type="button" onClick={() => setOpenService(openService === index ? -1 : index)}>
                  {openService === index ? 'Show less' : 'Learn more'} <Icon name="arrow" />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="work">
          <div className="section-copy">
            <p className="kicker">Work</p>
            <h2>What the studio is building.</h2>
          </div>
          <div className="work-showcase">
            {projects.map((item) => (
              <button key={item.name} type="button" className="work-card" onClick={() => (item.href ? navigate(item.href) : setProject(item))}>
                <img src={item.image} alt="" />
                <div>
                  <small className={item.tone}>{item.status}</small>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <span className="text-btn">Open project <Icon name="arrow" /></span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="section split" id="lab">
          <div>
            <p className="kicker">AI Lab & robotics</p>
            <h2>Where the next systems are rehearsed.</h2>
            <p>Generative tools, autonomous agents and applied research sit beside physical robotics: humanoid systems, manipulation and mobile autonomy.</p>
          </div>
          <div className="robot-row">
            {[
              ['/images/robot1.jpg', 'Humanoid systems'],
              ['/images/robot2.jpg', 'Robotic manipulation'],
              ['/images/robot3.jpg', 'Mobile autonomy']
            ].map(([src, label]) => (
              <article className="robot-card" key={src}>
                <img src={src} alt={label} />
                <span><Icon name="bot" /> {label}</span>
              </article>
            ))}
          </div>
        </section>

        {showDrone && (
          <section className="section drone" id="pivot-2027">
            <div>
              <p className="kicker"><Icon name="drone" /> Drone delivery · 2027</p>
              <h2>Next year, we start a drone delivery company.</h2>
              <p>Dani-Tech is building an aerial delivery company for 2027. The first routes are planned for Nigerian cities: parcels, pharmacy runs and same-day drops, flown by our own aircraft and coordinated by software we already know how to ship.</p>
              <a className="solid" href="#contact">Talk about a delivery route <Icon name="arrow" /></a>
            </div>
            <div className="drone-points">
              <article><span className="icon-badge"><Icon name="drone" /></span><h3>The fleet</h3><p>Small delivery aircraft sized for city hops, built to fly in the heat, dust and short runways of local conditions.</p></article>
              <article><span className="icon-badge"><Icon name="target" /></span><h3>The routes</h3><p>Neighbourhood drops first. Shops, clinics and homes on a map we can actually serve, then more cities as the network holds.</p></article>
              <article><span className="icon-badge"><Icon name="spark" /></span><h3>The desk</h3><p>Orders, pilots and handoff live in one system, so a delivery is tracked from the counter to the door.</p></article>
            </div>
          </section>
        )}

        <section className="section" id="process">
          <div className="section-copy">
            <p className="kicker">How we work</p>
            <h2>Four steps. No mystery.</h2>
          </div>
          <div className="steps">
            {process.map((item) => (
              <article className="pretty-card" key={item.step}>
                <span className="icon-badge">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="leadership">
          <div className="section-copy">
            <p className="kicker">Leadership</p>
            <h2>Meet the visionaries behind Dani-Tech.</h2>
            <p>Leading innovation through technology, artificial intelligence, robotics and digital transformation.</p>
          </div>
          <div className="leaders">
            {leaders.map((person, index) => (
              <article className={index % 2 ? 'founder reverse' : 'founder'} key={person.name}>
                <div className="founder-photo">
                  <div className="ring-rotate" />
                  <div className="photo-wrap"><img src={person.photo} alt={person.name} /></div>
                  {(person.chips || []).map((chip, chipIndex) => (
                    <span className={`chip chip-${chipIndex + 1}`} key={chip}>{chip}</span>
                  ))}
                </div>
                <div className="founder-body">
                  <h3>{person.name}</h3>
                  <p className="founder-role">{person.role}</p>
                  <p className="founder-bio">{person.bio}</p>
                  <ul className="highlights">
                    {person.points.map((point) => <li key={point}><span>✓</span>{point}</li>)}
                  </ul>
                  <div className="icon-row">
                    {person.links.map((link) => (
                      <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} title={link.label}>
                        <i className={`bi ${bi[link.label] || 'bi-link-45deg'}`} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="partners">
          <div className="section-copy">
            <p className="kicker">Clients</p>
            <h2>Trusted with real businesses.</h2>
          </div>
          <ClientReel />
          <div className="partner-row">
            {partners.map((partner) => (
              <div className="pretty-card" key={partner.name}>
                <img src={partner.logo} alt="" />
                <strong>{partner.name}</strong>
                <span>{partner.work}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <div>
            <p className="kicker">Contact</p>
            <h2>Tell us what you want built.</h2>
            <p>Tell us what you need. We receive every form and get back to you.</p>
            <div className="contact-cards">
              {contacts.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                  <span className="icon-badge"><i className={`bi ${bi[item.label] || 'bi-link-45deg'}`} /></span>
                  <span>
                    <em>{item.label}</em>
                    <strong>{item.value}</strong>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <form onSubmit={submit}>
            <label>Name<input value={form.name} onChange={setField('name')} placeholder="Your name" /></label>
            <label>Email<input type="email" value={form.email} onChange={setField('email')} placeholder="you@company.com" /></label>
            <div className="two">
              <label>Phone<input value={form.phone} onChange={setField('phone')} placeholder="+234…" /></label>
              <label>Company<input value={form.company} onChange={setField('company')} placeholder="Optional" /></label>
            </div>
            <div className="two">
              <label>Service
                <select value={form.service} onChange={setField('service')}>
                  {serviceOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label>Budget
                <select value={form.budget} onChange={setField('budget')}>
                  {budgetOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
            </div>
            <label>Message<textarea rows="5" value={form.message} onChange={setField('message')} placeholder="What should we build, and by when?" /></label>
            {error && <p className="form-note err">{error}</p>}
            {sent && <p className="form-note ok">Received. We will get back to you.</p>}
            <button className="solid" type="submit">Send to Dani-Tech <Icon name="send" /></button>
          </form>
        </section>

        <section className="section faq">
          {faqs.map((item) => (
            <article className="pretty-card" key={item.q}>
              <span className="icon-badge"><Icon name="spark" /></span>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-panel">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="brand">
                <img src="/images/logo.jpg" alt="" />
                <span>
                  <strong>Dani-Tech</strong>
                  <em>Innovation & Solutions</em>
                </span>
              </div>
              <p><b>Building Tomorrow’s Technology Today.</b><br /><br />Dani-Tech develops intelligent software, artificial intelligence, robotics, smart automation and, from 2027, drone systems that solve real problems and empower businesses.</p>
              <div className="footer-social">
                {footerSocials.map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><i className={`bi ${bi[label]}`} /></a>
                ))}
              </div>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#leadership">Leadership</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#work">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4>Products</h4>
              <ul>
                <li><Link to="/dowealth-hr">DowealthHRMS</Link></li>
                <li><a href="#work">FarmLink</a></li>
                <li><a href="#work">Climax AI</a></li>
                <li><a href="#work">Dani-AI</a></li>
                <li><a href="#pivot-2027">Drones 2027</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><a href="mailto:danitech011@gmail.com">danitech011@gmail.com</a></li>
                <li><a href="tel:+2349128802572">+234 912 880 2572</a></li>
                <li><a href="https://wa.me/2349128802572" target="_blank" rel="noreferrer">WhatsApp</a></li>
                <li><a href="https://t.me/danitech01" target="_blank" rel="noreferrer">Telegram: @danitech01</a></li>
                <li><Link to="/admin">Admin desk</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} <strong>Dani-Tech</strong>. All Rights Reserved.</p>
            <p className="footer-line">Building Tomorrow’s Technology Today.</p>
            <p>Proudly Built in Nigeria.</p>
            <p className="footer-tags">AI Solutions • Robotics • Software Engineering • Smart Home Automation • Drones • Future Technologies</p>
          </div>
        </div>
      </footer>

      <ClimaxChat />

      {project && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setProject(null)}>
          <article onClick={(event) => event.stopPropagation()}>
            <img src={project.image} alt="" />
            <small className={project.tone}>{project.status}</small>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <a className="solid" href="#contact" onClick={() => setProject(null)}>Start this project <Icon name="arrow" /></a>
          </article>
        </div>
      )}
    </div>
  )
}
