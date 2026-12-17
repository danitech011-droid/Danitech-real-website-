import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './icons'
import { isAuthed, loadThreads, removeThread, sendReply, signIn, signOut, updateThread, ADMIN } from './inbox'
import { isChristmasSeason, loadControls, loadStats, saveControls } from './site'

function when(iso) {
  const date = new Date(iso)
  const now = new Date()
  if (date.toDateString() === now.toDateString()) return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return date.toLocaleDateString([], { day: 'numeric', month: 'short' })
}

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'DT'
}

function Messages() {
  const [threads, setThreads] = useState(loadThreads)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('open')
  const [activeId, setActiveId] = useState(null)
  const [draft, setDraft] = useState('')
  const [showInfo, setShowInfo] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    const sync = () => setThreads(loadThreads())
    window.addEventListener('danitech-inbox', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('danitech-inbox', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return threads
      .filter((thread) => (filter === 'archived' ? thread.archived : filter === 'starred' ? thread.starred && !thread.archived : !thread.archived))
      .filter((thread) => !needle || `${thread.name} ${thread.email} ${thread.service} ${thread.messages.map((m) => m.text).join(' ')}`.toLowerCase().includes(needle))
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
  }, [threads, query, filter])

  const active = threads.find((thread) => thread.id === activeId) || null
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }) }, [activeId, active?.messages.length])

  const openThread = (thread) => {
    setActiveId(thread.id)
    setShowInfo(false)
    if (thread.unread) updateThread(thread.id, { unread: false })
  }

  return (
    <div className={`desk ${active ? 'chat-open' : ''}`}>
      <aside className="chats">
        <header>
          <div>
            <img src="/images/logo.jpg" alt="" />
            <div>
              <strong>Messages</strong>
              <span>{threads.filter((thread) => thread.unread && !thread.archived).length} unread</span>
            </div>
          </div>
        </header>
        <div className="filters">
          {['open', 'starred', 'archived'].map((key) => (
            <button key={key} type="button" className={filter === key ? 'on' : ''} onClick={() => { setFilter(key); setActiveId(null) }}>{key}</button>
          ))}
        </div>
        <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search messages" />
        <div className="chat-list">
          {visible.length === 0 && <p className="empty">No conversations here yet.</p>}
          {visible.map((thread) => {
            const last = thread.messages[thread.messages.length - 1]
            return (
              <button key={thread.id} type="button" className={thread.id === activeId ? 'row active' : 'row'} onClick={() => openThread(thread)}>
                <span className="avatar">{initials(thread.name)}</span>
                <span>
                  <b>{thread.name}{thread.unread && <i />}</b>
                  <em>{thread.service}</em>
                  <small>{last?.from === 'admin' ? 'You: ' : ''}{last?.text}</small>
                </span>
                <time>{when(thread.updatedAt)}</time>
              </button>
            )
          })}
        </div>
      </aside>
      <section className="thread">
        {!active && (
          <div className="thread-empty">
            <img src="/images/logo.jpg" alt="" />
            <h2>Dani-Tech messages</h2>
            <p>Contact forms, Climax AI briefs and DowealthHR interest land here.</p>
          </div>
        )}
        {active && (
          <>
            <header className="thread-head">
              <button className="back" type="button" onClick={() => setActiveId(null)}>Back</button>
              <button className="who" type="button" onClick={() => setShowInfo((value) => !value)}>
                <span className="avatar">{initials(active.name)}</span>
                <span><strong>{active.name}</strong><small>{active.service} · {active.email}</small></span>
              </button>
              <div className="thread-actions">
                <button type="button" onClick={() => updateThread(active.id, { starred: !active.starred })}>{active.starred ? 'Starred' : 'Star'}</button>
                <button type="button" onClick={() => updateThread(active.id, { archived: !active.archived, unread: false })}>{active.archived ? 'Restore' : 'Archive'}</button>
                <button type="button" onClick={() => { if (window.confirm('Delete this conversation?')) { removeThread(active.id); setActiveId(null) } }}>Delete</button>
              </div>
            </header>
            {showInfo && (
              <div className="info-card">
                <p><span>Email</span>{active.email}</p>
                <p><span>Phone</span>{active.phone || 'Not given'}</p>
                <p><span>Company</span>{active.company || 'Not given'}</p>
                <p><span>Service</span>{active.service}</p>
                <p><span>Detail</span>{active.budget}</p>
              </div>
            )}
            <div className="bubbles">
              {active.messages.map((message) => (
                <div key={message.id} className={message.from === 'admin' ? 'bubble out' : 'bubble in'}>
                  <p>{message.text}</p>
                  <time>{when(message.time)}{message.from === 'admin' ? ' · ✓✓' : ''}</time>
                </div>
              ))}
              <div ref={endRef} />
            </div>
            <form className="composer" onSubmit={(event) => { event.preventDefault(); if (!draft.trim()) return; sendReply(active.id, draft); setDraft('') }}>
              <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a reply" />
              <button type="submit">Send</button>
            </form>
          </>
        )}
      </section>
    </div>
  )
}

function Tools() {
  const [threads, setThreads] = useState(loadThreads)
  const [stats, setStats] = useState(loadStats)
  const [controls, setControls] = useState(loadControls)

  useEffect(() => {
    const sync = () => { setThreads(loadThreads()); setStats(loadStats()); setControls(loadControls()) }
    window.addEventListener('danitech-inbox', sync)
    window.addEventListener('danitech-controls', sync)
    return () => {
      window.removeEventListener('danitech-inbox', sync)
      window.removeEventListener('danitech-controls', sync)
    }
  }, [])

  const toggle = (key) => {
    const next = { ...controls, [key]: !controls[key] }
    setControls(next)
    saveControls(next)
  }

  const open = threads.filter((thread) => !thread.archived)
  const replied = threads.filter((thread) => thread.messages.some((message) => message.from === 'admin')).length

  return (
    <div className="tool-screen">
      <h2>Website activity</h2>
      <div className="tool-grid">
        <article><b>{stats.visits}</b><span>Site visits on this device</span></article>
        <article><b>{open.length}</b><span>Open conversations</span></article>
        <article><b>{replied}</b><span>Threads with a reply</span></article>
        <article><b>{threads.filter((thread) => thread.service === 'DowealthHRMS').length}</b><span>DowealthHR interest</span></article>
      </div>
      <h3>Controls</h3>
      <label className="switch"><input type="checkbox" checked={controls.showDrone !== false} onChange={() => toggle('showDrone')} /> Show the 2027 drones & robotics section</label>
      <label className="switch"><input type="checkbox" checked={controls.showChristmas !== false} onChange={() => toggle('showChristmas')} /> Christmas look during the season</label>
      <p className="hint">{isChristmasSeason() ? 'Christmas styling is in season until 2 January.' : 'The site is on its normal look. Christmas returns each December and lifts on 2 January.'}</p>
      <h3>Latest activity</h3>
      <ul className="activity">
        {threads.slice(0, 6).map((thread) => (
          <li key={thread.id}><strong>{thread.name}</strong> · {thread.service}<small>{when(thread.updatedAt)}</small></li>
        ))}
        {threads.length === 0 && <li>No form activity yet.</li>}
      </ul>
    </div>
  )
}

function Settings({ onLogout }) {
  return (
    <div className="tool-screen">
      <h2>Settings</h2>
      <article className="pretty-card">
        <h3>Desk access</h3>
        <p>{ADMIN.email}</p>
        <p className="hint">Messages are stored in this browser. A form sent from another device will not appear until the desk is connected to a server.</p>
        <button className="solid" type="button" onClick={onLogout}>Log out</button>
      </article>
      <article className="pretty-card">
        <h3>Public site</h3>
        <p>danitech011@gmail.com</p>
        <p>+234 912 880 2572</p>
        <Link to="/">Open the website</Link>
      </article>
    </div>
  )
}

export default function Admin() {
  const [authed, setAuthed] = useState(isAuthed)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [tab, setTab] = useState('messages')

  if (!authed) {
    return (
      <div className="login">
        <form onSubmit={(event) => { event.preventDefault(); if (signIn(email, password)) setAuthed(true); else setLoginError('Those details do not match the desk.') }}>
          <img src="/images/logo.jpg" alt="" />
          <h1>Dani-Tech desk</h1>
          <p>Messages, site tools and settings live here.</p>
          <label>Email<input value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" /></label>
          <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" /></label>
          {loginError && <p className="form-note err">{loginError}</p>}
          <button className="solid" type="submit">Enter desk</button>
          <p className="hint">Desk access: {ADMIN.email} · {ADMIN.password}</p>
          <Link to="/">Back to the website</Link>
        </form>
      </div>
    )
  }

  return (
    <div className="admin-app">
      <div className="admin-body">
        {tab === 'messages' && <Messages />}
        {tab === 'tools' && <Tools />}
        {tab === 'settings' && <Settings onLogout={() => { signOut(); setAuthed(false) }} />}
      </div>
      <nav className="admin-tabs">
        <button type="button" className={tab === 'messages' ? 'on' : ''} onClick={() => setTab('messages')}><Icon name="chat" /> Messages</button>
        <button type="button" className={tab === 'tools' ? 'on' : ''} onClick={() => setTab('tools')}><Icon name="chart" /> Tools</button>
        <button type="button" className={tab === 'settings' ? 'on' : ''} onClick={() => setTab('settings')}><Icon name="gear" /> Settings</button>
      </nav>
    </div>
  )
}
