import { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', eventType: '', date: '', guests: '', message: ''
  })
  const [sent, setSent] = useState(false)

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.inner}>
        <div className={styles.infoCol}>
          <p className="section-label">Get in Touch</p>
          <h2 className={`section-title ${styles.title}`}>
            Let's Plan Your<br />Perfect Event
          </h2>
          <p className={styles.sub}>
            Tell us about your event and we'll be in touch within 24 hours with a personalised quote and menu suggestions.
          </p>

          <div className={styles.contacts}>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📞</span>
              <div>
                <div className={styles.contactLabel}>Phone</div>
                <a href="tel:+919866840427" className={styles.contactVal}>+91 9866840427</a>
                <a href="tel:+919346495546" className={styles.contactVal} style={{display:'block'}}>+91 9346495546</a>
              </div>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>✉️</span>
              <div>
                <div className={styles.contactLabel}>Email</div>
                <a href="mailto:mustafa@orange-catering.com" className={styles.contactVal}>mustafa@orange-catering.com</a>
              </div>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📍</span>
              <div>
                <div className={styles.contactLabel}>Location</div>
                <span className={styles.contactVal}>Capital Homes, B.R.T.S Road, India</span>
              </div>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>🕐</span>
              <div>
                <div className={styles.contactLabel}>Hours</div>
                <span className={styles.contactVal}>Mon – Sun, 6 AM – 10 PM</span>
              </div>
            </div>
          </div>

          <div className={styles.socials}>
            <a
              href="https://wa.me/919866840427"
              className={styles.social}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/orange_caterings_"
              className={styles.social}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a href="mailto:mustafa@orange-catering.com" className={styles.social}>Email Us</a>
          </div>
        </div>

        <div className={styles.formCol}>
          {sent ? (
            <div className={styles.successBox}>
              <div className={styles.successIcon}>🎉</div>
              <h3>We've received your enquiry!</h3>
              <p>Our team will be in touch within 24 hours. Get ready for something delicious.</p>
              <button className="btn-primary" onClick={() => setSent(false)}>
                <span>Send Another</span>
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={submit}>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Full Name *</label>
                  <input name="name" value={form.name} onChange={handle} required placeholder="Your name" />
                </div>
                <div className={styles.field}>
                  <label>Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handle} required placeholder="your@email.com" />
                </div>
              </div>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Phone</label>
                  <input name="phone" value={form.phone} onChange={handle} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className={styles.field}>
                  <label>Event Type *</label>
                  <select name="eventType" value={form.eventType} onChange={handle} required>
                    <option value="">Select type</option>
                    <option>Wedding</option>
                    <option>Corporate Event</option>
                    <option>Private Party</option>
                    <option>Festival / Outdoor</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Event Date</label>
                  <input name="date" type="date" value={form.date} onChange={handle} />
                </div>
                <div className={styles.field}>
                  <label>Number of Guests</label>
                  <input name="guests" value={form.guests} onChange={handle} placeholder="e.g. 100" />
                </div>
              </div>
              <div className={styles.field}>
                <label>Tell Us More</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handle}
                  rows={4}
                  placeholder="Dietary requirements, theme, special requests..."
                />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <span>Send Enquiry</span>
                <span>→</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
