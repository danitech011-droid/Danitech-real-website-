const KEY = 'danitech-inbox'
const AUTH = 'danitech-admin-session'

export const ADMIN = {
  email: 'admin@danitech.com',
  password: 'danitech123'
}

export function loadThreads() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function write(threads) {
  localStorage.setItem(KEY, JSON.stringify(threads))
  window.dispatchEvent(new Event('danitech-inbox'))
}

export function addInquiry(fields) {
  const now = new Date().toISOString()
  const thread = {
    id: crypto.randomUUID(),
    name: String(fields.name || '').trim(),
    email: String(fields.email || '').trim(),
    phone: String(fields.phone || '').trim(),
    company: String(fields.company || '').trim(),
    service: fields.service,
    budget: fields.budget,
    unread: true,
    starred: false,
    archived: false,
    updatedAt: now,
    messages: [
      {
        id: crypto.randomUUID(),
        from: 'client',
        text: String(fields.message || '').trim() || 'New enquiry',
        time: now
      }
    ]
  }
  write([thread, ...loadThreads()])
  return thread
}

export function updateThread(id, patch) {
  write(loadThreads().map((thread) => (thread.id === id ? { ...thread, ...patch } : thread)))
}

export function sendReply(id, text) {
  const now = new Date().toISOString()
  write(
    loadThreads().map((thread) =>
      thread.id === id
        ? {
            ...thread,
            unread: false,
            updatedAt: now,
            messages: [...thread.messages, { id: crypto.randomUUID(), from: 'admin', text: text.trim(), time: now }]
          }
        : thread
    )
  )
}

export function removeThread(id) {
  write(loadThreads().filter((thread) => thread.id !== id))
}

export function isAuthed() {
  return sessionStorage.getItem(AUTH) === 'true'
}

export function signIn(email, password) {
  const ok = email.trim().toLowerCase() === ADMIN.email && password === ADMIN.password
  if (ok) sessionStorage.setItem(AUTH, 'true')
  return ok
}

export function signOut() {
  sessionStorage.removeItem(AUTH)
}
