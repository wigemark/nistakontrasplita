'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const PORTAL_ID = '147970070'
  const FORM_ID = '2172cde8-93c3-4631-83b7-303701dfe620'
  const REGION = 'eu1'
  const [error, setError] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(false)
    const form = e.target
    const payload = {
      fields: [
        { name: 'firstname', value: form.name.value },
        { name: 'email', value: form.email.value },
        { name: 'company', value: form.company.value || '' },
        { name: 'message', value: form.message.value },
        { name: 'start_date', value: form.start_date.value || '' },
      ],
      context: {
        pageUri: 'https://nistakontrasplita.com',
        pageName: 'Ništa Kontra Splita — Contact',
      },
    }

    try {
      const res = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_ID}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      )
      if (res.ok) {
        setSubmitted(true)
      } else {
        // Fallback to mailto if HubSpot fails
        const subject = encodeURIComponent(`From nistakontrasplita.com — ${form.name.value}`)
        const body = encodeURIComponent(`Name: ${form.name.value}\nCompany: ${form.company.value}\n\n${form.message.value}`)
        window.open(`mailto:davidwigemark@gmail.com?subject=${subject}&body=${body}`)
        setSubmitted(true)
      }
    } catch (err) {
      // Network error — fallback to mailto
      const subject = encodeURIComponent(`From nistakontrasplita.com — ${form.name.value}`)
      const body = encodeURIComponent(`Name: ${form.name.value}\nCompany: ${form.company.value}\n\n${form.message.value}`)
      window.open(`mailto:davidwigemark@gmail.com?subject=${subject}&body=${body}`)
      setSubmitted(true)
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl text-ink-900 mb-3">
            Let&apos;s talk
          </h2>
          <p className="font-body text-ink-500 text-lg">
            Coffee, a call, or just a message. I&apos;m ready to listen.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="text-4xl mb-4">☕</div>
            <h3 className="font-display text-2xl text-ink-900 mb-2">Thanks for reaching out</h3>
            <p className="font-body text-ink-500">I&apos;ll get back to you soon. Hvala!</p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-body text-sm text-ink-600 mb-1.5" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-stone-mid bg-stone-warm font-body text-ink-800 placeholder:text-ink-300 focus:outline-none focus:border-adriatic-400 focus:ring-2 focus:ring-adriatic-100 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block font-body text-sm text-ink-600 mb-1.5" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-stone-mid bg-stone-warm font-body text-ink-800 placeholder:text-ink-300 focus:outline-none focus:border-adriatic-400 focus:ring-2 focus:ring-adriatic-100 transition-all"
                  placeholder="you@company.com"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-body text-sm text-ink-600 mb-1.5" htmlFor="company">
                  Company <span className="text-ink-300">(optional)</span>
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-stone-mid bg-stone-warm font-body text-ink-800 placeholder:text-ink-300 focus:outline-none focus:border-adriatic-400 focus:ring-2 focus:ring-adriatic-100 transition-all"
                  placeholder="Where do you work?"
                />
              </div>
              <div>
                <label className="block font-body text-sm text-ink-600 mb-1.5" htmlFor="start_date">
                  When would you need me to start?
                </label>
                <select
                  id="start_date"
                  name="start_date"
                  className="w-full px-4 py-3 rounded-lg border border-stone-mid bg-stone-warm font-body text-ink-800 focus:outline-none focus:border-adriatic-400 focus:ring-2 focus:ring-adriatic-100 transition-all appearance-none"
                  defaultValue=""
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%239A9AB0' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                >
                  <option value="" disabled>Select timeline</option>
                  <option value="Immediately">Immediately</option>
                  <option value="Within 1 month">Within 1 month</option>
                  <option value="Within 3 months">Within 3 months</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-body text-sm text-ink-600 mb-1.5" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-stone-mid bg-stone-warm font-body text-ink-800 placeholder:text-ink-300 focus:outline-none focus:border-adriatic-400 focus:ring-2 focus:ring-adriatic-100 transition-all resize-none"
                placeholder="What would you like to talk about?"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-adriatic-500 text-white font-body font-medium rounded-lg hover:bg-adriatic-600 transition-colors focus:outline-none focus:ring-2 focus:ring-adriatic-300 focus:ring-offset-2"
            >
              Send message
            </button>
          </motion.form>
        )}

        {/* Direct contact fallback */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center space-y-2"
        >
          <p className="font-body text-sm text-ink-400">Or reach me directly:</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm font-body">
            <a href="mailto:davidwigemark@gmail.com" className="text-adriatic-600 hover:text-adriatic-700 transition-colors underline">
              davidwigemark@gmail.com
            </a>
            <a href="tel:+46762881733" className="text-adriatic-600 hover:text-adriatic-700 transition-colors underline">
              +46 76 288 1733
            </a>
            <a href="https://www.linkedin.com/in/davidwigemark/" target="_blank" rel="noopener" className="text-adriatic-600 hover:text-adriatic-700 transition-colors underline">
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
