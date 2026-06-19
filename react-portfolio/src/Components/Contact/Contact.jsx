import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import styles from './Contact.module.css'

function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus('')

    const templateParams = {
      name: formRef.current.querySelector('[name="name"]').value,
      email: formRef.current.querySelector('[name="email"]').value,
      subject: formRef.current.querySelector('[name="subject"]').value,
      message: formRef.current.querySelector('[name="message"]').value,
    }

    emailjs.send(
      'service_denshiya',
      'template_zh32mko',
      templateParams,
      'hcwMMtCmtbP0cWJxy'
    ).then(() => {
      setStatus('success')
      setLoading(false)
      formRef.current.reset()
    }).catch((error) => {
      console.log('EmailJS Error:', error)
      setStatus('error')
      setLoading(false)
    })
  }

  return (
    <section className={styles.contact} id="contact">
      <p className={styles.label}>// Get In Touch</p>
      <h2 className={styles.title}>Contact <span>Me</span></h2>

      <div className={styles.contactGrid}>
        <div className={styles.contactInfo}>
          <h3>Let's Work Together</h3>
          <p>Feel free to reach out — let's build something great together!</p>

          <div className={styles.infoItems}>
            <div className={styles.infoItem}>
              <span className={styles.icon}>📧</span>
              <div>
                <p className={styles.infoLabel}>Email</p>
                <p>denshiyamoses04@gmail.com</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.icon}>📱</span>
              <div>
                <p className={styles.infoLabel}>Phone</p>
                <p>+91 7339385272</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.icon}>📍</span>
              <div>
                <p className={styles.infoLabel}>Location</p>
                <p>Chennai</p>
              </div>
            </div>
          </div>

          <div className={styles.socialLinks}>
            <a href="https://linkedin.com/in/denshiyamoisen-m" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/Denshiya-M" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <div className={styles.contactForm}>
          <form ref={formRef} onSubmit={sendEmail}>
            <div className={styles.formGroup}>
              <input type="text" name="name" placeholder="Your Name" required />
            </div>
            <div className={styles.formGroup}>
              <input type="email" name="email" placeholder="Your Email" required />
            </div>
            <div className={styles.formGroup}>
              <input type="text" name="subject" placeholder="Subject" required />
            </div>
            <div className={styles.formGroup}>
              <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' && (
              <p className={styles.successMsg}>✅ Message sent successfully!</p>
            )}
            {status === 'error' && (
              <p className={styles.errorMsg}>❌ Something went wrong. Try again!</p>
            )}
          </form>
        </div>
      </div>

      <footer className={styles.footer}>
      
      </footer>
    </section>
  )
}

export default Contact