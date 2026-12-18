import { useState } from 'react'
import content from '../content.js'

const storageKey = 'taste-navigator-waitlist'
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  try {
    const savedEmails = window.localStorage.getItem(storageKey)
    if (!savedEmails) return { emails: [], failed: false }

    const parsedEmails = JSON.parse(savedEmails)
    if (!Array.isArray(parsedEmails)) {
      return { emails: [], failed: true }
    }

    const emails = parsedEmails
      .filter((savedEmail) => typeof savedEmail === 'string')
      .map((savedEmail) => savedEmail.trim().toLowerCase())
      .filter((savedEmail) => emailPattern.test(savedEmail))

    return { emails: [...new Set(emails)], failed: false }
  } catch {
    return { emails: [], failed: true }
  }
}

function Waitlist() {
  const [stored, setStored] = useState(readEmails)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(null)
  const status = feedback ?? (
    stored.failed
      ? { message: content.waitlist.storageError, type: 'error' }
      : null
  )

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!emailPattern.test(normalizedEmail)) {
      setFeedback({ message: content.waitlist.error, type: 'error' })
      return
    }

    const current = readEmails()
    if (current.emails.includes(normalizedEmail)) {
      setStored(current)
      setFeedback({ message: content.waitlist.duplicate, type: 'info' })
      return
    }

    const nextEmails = [...current.emails, normalizedEmail]
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextEmails))
      setStored({ emails: nextEmails, failed: false })
      setEmail('')
      setFeedback({ message: content.waitlist.done, type: 'success' })
    } catch {
      setStored({ ...current, failed: true })
      setFeedback({ message: content.waitlist.storageError, type: 'error' })
    }
  }

  return (
    <section className="waitlist-section section-pad" id={content.waitlist.id}>
      <div className="page-width">
        <div className="waitlist-panel">
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p className="waitlist-description">{content.waitlist.description}</p>
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <div className="waitlist-field">
              <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
              <input
                id="waitlist-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={content.waitlist.placeholder}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setFeedback(null)
                }}
                aria-invalid={feedback?.message === content.waitlist.error}
                aria-describedby={status ? 'waitlist-feedback' : undefined}
              />
            </div>
            <button className="button button-primary waitlist-button" type="submit">
              {content.waitlist.action}
            </button>
          </form>
          {status && (
            <p
              className={`waitlist-message waitlist-message-${status.type}`}
              id="waitlist-feedback"
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          )}
          <p className="waitlist-count">
            {content.waitlist.count.replace('{count}', String(stored.emails.length))}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
