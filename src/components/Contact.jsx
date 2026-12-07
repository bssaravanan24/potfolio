
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPaperPlane
} from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState({
    type: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))

    setStatus({ type: '', message: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading) return

    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

      if (!accessKey) {
        throw new Error('Web3Forms access key is missing.')
      }

      const response = await fetch(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: formData.name,
            email: formData.email,
            subject: `Portfolio Contact: ${formData.subject}`,
            message: formData.message,
            from_name: 'Portfolio Contact Form',
            botcheck: ''
          })
        }
      )

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to send your message.'
        )
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully. I will contact you soon.'
      })

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })

    } catch (error) {
      console.error('Contact form error:', error)

      setStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="contact">

      <div className="contact-container">

        <motion.h2
          className="section-title contact-title-styled"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Contact <span className="title-highlight">Me</span>
        </motion.h2>

        <motion.p
          className="contact-subtitle-main"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Feel free to reach out with any questions, project inquiries,
          or just to say hello. I'm always open to discussing new
          opportunities and ideas.
        </motion.p>

        <motion.div
          className="contact-form-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >

          <h3 className="form-card-title">Send a Message</h3>

          <form
            className="contact-form-modern"
            onSubmit={handleSubmit}
          >

            <div className="form-row">

              <div className="form-group-contact">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  autoComplete="name"
                />
              </div>

              <div className="form-group-contact">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={254}
                  autoComplete="email"
                />
              </div>

            </div>

            <div className="form-group-contact">
              <input
                type="text"
                name="subject"
                placeholder="Subject *"
                value={formData.subject}
                onChange={handleChange}
                required
                maxLength={150}
              />
            </div>

            <div className="form-group-contact">
              <textarea
                name="message"
                rows="4"
                placeholder="Your Message *"
                value={formData.message}
                onChange={handleChange}
                required
                maxLength={5000}
              />
            </div>

            {status.message && (
              <motion.div
                className={`contact-status ${status.type}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </motion.div>
            )}

            <motion.button
              type="submit"
              className="btn-send-message-new"
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Message'}
              {!loading && <FaPaperPlane />}
            </motion.button>

          </form>
        </motion.div>
      </div>

      <footer className="footer">
        <div className="footer-content">

          <p className="footer-copyright">
            © {new Date().getFullYear()} Saravanan. All rights reserved.
          </p>

          <div className="footer-social">

            <a
              href="YOUR_LINKEDIN_URL"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-icon"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="YOUR_GITHUB_URL"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-icon"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="mailto:saravananbalu2408@gmail.com"
              className="footer-social-icon"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>

          </div>
        </div>
      </footer>

    </section>
  )
}

export default Contact
