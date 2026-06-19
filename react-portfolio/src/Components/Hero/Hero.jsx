import { useEffect, useState } from 'react'
import styles from './Hero.module.css'
import profilePhoto from '../../assets/profile_photo.jpg'

function Hero() {
  const roles = ['Full Stack Developer']

  const [text, setText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = roles[roleIndex]

      if (!deleting) {
        setText(current.slice(0, charIndex + 1))
        setCharIndex(c => c + 1)

        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1500)
        }
      } else {
        setText(current.slice(0, charIndex - 1))
        setCharIndex(c => c - 1)

        if (charIndex - 1 === 0) {
          setDeleting(false)
          setRoleIndex(r => (r + 1) % roles.length)
        }
      }
    }, deleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, roleIndex])

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.heroContent}>
        <p className={styles.greeting}>Hello, It's Me</p>

        <h1 className={styles.name}>Denshiya M</h1>

        <h3 className={styles.role}>
          And I'm a <span className={styles.typed}>{text}</span>
          <span className={styles.cursor}>|</span>
        </h3>

        <p className={styles.desc}>
          A passionate Full Stack Developer and 2026 B.E. CSE graduate
          from Chennai. Skilled in Java, HTML, CSS, JavaScript, React,
          and MySQL. I enjoy building responsive web applications and
          solving real-world problems through code.
        </p>

        <div className={styles.btns}>
          <a href="#contact" className={styles.btnPrimary}>
            Contact Me
          </a>

          <a href="#projects" className={styles.btnOutline}>
            My Work
          </a>
        </div>
      </div>

      <div className={styles.heroImage}>
        <div className={styles.glowCircle}>
          <img src={profilePhoto} alt="Denshiya M" />
        </div>
      </div>
    </section>
  )
}

export default Hero