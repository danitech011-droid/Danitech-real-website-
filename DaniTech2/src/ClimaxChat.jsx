import { useState } from 'react'
import { addInquiry } from './inbox'

const starters = ['Our services', 'Current projects', 'Talk to the team']

function answer(text) {
  const q = text.toLowerCase()
  if (q.includes('service') || q.includes('what do you')) {
    return 'Dani-Tech builds websites, apps, robotics, graphics, branding, and social media. Tell me which one you need and I can point you to the right place.'
  }
  if (q.includes('project') || q.includes('farm') || q.includes('threndz') || q.includes('conversa') || q.includes('dani-ai')) {
    return 'In the studio now: DowealthHRMS and FarmLink are coming soon, Climax AI is already live on this site, and Dani-AI plus the AI Lab are in research.'
  }
  if (q.includes('climax') || q.includes('who are you')) {
    return 'I am Climax AI, powered by Dani-Tech. I can explain the work, the team, and help you leave a project brief for the desk.'
  }
  if (q.includes('leader') || q.includes('founder') || q.includes('ceo') || q.includes('team')) {
    return 'Oloruntoba Daniel Abiodun founded Dani-Tech. Kudabo Isaac Oloruntoba is CEO. Stephanie Dominic, The Tech Steph, is CTO.'
  }
  if (q.includes('contact') || q.includes('phone') || q.includes('email') || q.includes('talk') || q.includes('human')) {
    return 'You can reach the team at danitech011@gmail.com or +234 912 880 2572. Or tap “Leave a brief” and I will send your note straight to the admin desk.'
  }
  if (q.includes('price') || q.includes('cost') || q.includes('budget')) {
    return 'Budgets usually start under ₦500k and go past ₦5m, depending on the product. Use the contact form and pick a range so the team can reply with a fit.'
  }
  if (q.includes('nigeria') || q.includes('where')) {
    return 'Dani-Tech is proudly built in Nigeria and works with teams anywhere the problem is real.'
  }
  return 'I can help with services, products, the leadership team, or starting a project. Ask me anything about Dani-Tech.'
}

export default function ClimaxChat() {
  const [open, setOpen] = useState(false)
  const [brief, setBrief] = useState(false)
  const [note, setNote] = useState('')
  const [draft, setDraft] = useState({ name: '', email: '', message: '' })
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hi, I am Climax AI, powered by Dani-Tech. Ask about our work, or leave a brief for the team.' }
  ])

  const ask = (text) => {
    const clean = text.trim()
    if (!clean) return
    setMessages((current) => [...current, { from: 'you', text: clean }, { from: 'ai', text: answer(clean) }])
  }

  const sendBrief = (event) => {
    event.preventDefault()
    if (!draft.name.trim() || !draft.email.trim() || !draft.message.trim()) {
      setNote('Name, email, and a short brief are needed.')
      return
    }
    addInquiry({ ...draft, phone: '', company: '', service: 'Climax AI', budget: 'Not sure yet' })
    setNote('')
    setBrief(false)
    setDraft({ name: '', email: '', message: '' })
    setMessages((current) => [...current, { from: 'ai', text: 'Sent. The Dani-Tech desk can see your brief now.' }])
  }

  return (
    <div className={`climax ${open ? 'open' : ''}`}>
      {open && (
        <section className="climax-panel" aria-label="Climax AI chat">
          <header>
            <img src="/images/climax.jpg" alt="" />
            <div>
              <strong>Climax AI</strong>
              <span>Powered by Dani-Tech</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </header>
          <div className="climax-log">
            {messages.map((message, index) => (
              <p key={index} className={message.from}>{message.text}</p>
            ))}
          </div>
          <div className="climax-chips">
            {starters.map((item) => (
              <button key={item} type="button" onClick={() => ask(item)}>{item}</button>
            ))}
            <button type="button" onClick={() => setBrief((value) => !value)}>Leave a brief</button>
          </div>
          {brief && (
            <form className="climax-brief" onSubmit={sendBrief}>
              <input placeholder="Name" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
              <input placeholder="Email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} />
              <textarea rows="2" placeholder="What should we build?" value={draft.message} onChange={(event) => setDraft({ ...draft, message: event.target.value })} />
              {note && <small>{note}</small>}
              <button type="submit">Send to the desk</button>
            </form>
          )}
          <form
            className="climax-ask"
            onSubmit={(event) => {
              event.preventDefault()
              const field = event.currentTarget.elements.q
              ask(field.value)
              field.value = ''
            }}
          >
            <input name="q" placeholder="Ask Climax AI…" />
            <button type="submit">Send</button>
          </form>
        </section>
      )}
      <button className="climax-launch" type="button" onClick={() => setOpen((value) => !value)} aria-label="Open Climax AI, powered by Dani-Tech">
        <img src="/images/climax.jpg" alt="Climax AI" />
      </button>
    </div>
  )
}
