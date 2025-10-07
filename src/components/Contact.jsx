import React, { useState } from 'react'
import emailjs from 'emailjs-com'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    emailjs
      .sendForm(
        'service_hrrtd7l',     // 🔹 replace with your EmailJS Service ID
        'YOUR_TEMPLATE_ID',    // 🔹 replace with your EmailJS Template ID
        e.target,
        'YOUR_PUBLIC_KEY'      // 🔹 replace with your EmailJS Public Key
      )
      .then(() => {
        setSent(true)
        setLoading(false)
      })
      .catch((err) => {
        console.error('EmailJS error:', err)
        setError('Something went wrong. Please try again later.')
        setLoading(false)
      })
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: 6 }}>Contact</h2>
      <p style={{ color: 'var(--muted)', marginTop: 0 }}>
        Feel free to reach out — I’ll get back to you shortly.
      </p>

      {!sent ? (
        <form
          onSubmit={onSubmit}
          className="grid"
          style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}
        >
          <div>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" required placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label htmlFor="msg">Message</label>
            <textarea
              id="msg"
              name="message"
              required
              rows={6}
              placeholder="Please send me a text"
            />
          </div>
          <div>
            <button className="cta primary" type="submit" disabled={loading}>
              {loading ? 'Sending…' : 'Send'}
            </button>
          </div>
          {error && (
            <div style={{ color: 'red', gridColumn: '1 / -1' }}>{error}</div>
          )}
        </form>
      ) : (
        <div className="card">
          <strong>Thanks!</strong> Your message has been sent successfully.
        </div>
      )}
    </div>
  )
}
