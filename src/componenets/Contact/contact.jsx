import './contact.css'
import React, { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    // Build mailto link
    const mailto = `mailto:lawrence3maurice@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.location.href = mailto
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className='contact' id="contact" aria-label="Contact section">
      <div className='section-wrapper'>
        <div className='contact__inner'>
          <span className='section-label animate-fade-up'>Get in touch</span>

          <div className='contact__header'>
            <h2 className='contact__title animate-fade-up delay-1'>
              Let's work<br /><em>together</em>
            </h2>
            <p className='contact__subtitle animate-fade-up delay-2'>
              Have a project in mind or just want to say hello?
              Drop me a message — I usually respond within 24 hours.
            </p>
          </div>

          <div className='contact__grid'>
            {/* Form */}
            <form
              className='contact__form animate-fade-up delay-2'
              onSubmit={handleSubmit}
              aria-label="Contact form"
            >
              <div className='contact__form-row'>
                <div className='contact__field'>
                  <label className='contact__label' htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    className='contact__input'
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className='contact__field'>
                  <label className='contact__label' htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    className='contact__input'
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className='contact__field'>
                <label className='contact__label' htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  className='contact__input'
                  type="text"
                  name="subject"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className='contact__field'>
                <label className='contact__label' htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className='contact__textarea'
                  name="message"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                id="contact-submit"
                type="submit"
                className={`contact__submit ${sent ? 'contact__submit--sent' : ''}`}
              >
                {sent ? '✓ Message sent!' : 'Send message →'}
              </button>
            </form>

            {/* Info Panel */}
            <div className='contact__info animate-fade-up delay-3'>
              <div className='contact__availability'>
                <span className='contact__availability-dot' aria-hidden="true" />
                <span className='contact__availability-text'>Available for new projects</span>
              </div>

              <div className='contact__info-card'>
                <div className='contact__info-label'>Email</div>
                <div className='contact__info-value'>
                  <a
                    href="mailto:lawrence3maurice@gmail.com"
                    className='contact__info-link'
                    id="contact-email-link"
                  >
                    lawrence3maurice@gmail.com
                  </a>
                </div>
              </div>

              <div className='contact__info-card'>
                <div className='contact__info-label'>Response time</div>
                <div className='contact__info-value'>Within 24 hours</div>
              </div>

              <div className='contact__info-card'>
                <div className='contact__info-label'>Preferred work</div>
                <div className='contact__info-value'>Freelance · Remote · Full-time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
