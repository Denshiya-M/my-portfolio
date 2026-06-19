import styles from './About.module.css'

function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.aboutContent}>
        <p className={styles.label}>// About Me</p>
        <h2 className={styles.title}>
          Full Stack <span>Developer!</span>
        </h2>
        <p className={styles.desc}>
          I'm a passionate Full Stack Developer with hands-on experience 
          in React JS and Spring Boot. I love building clean, efficient 
          web applications that solve real problems.
        </p>
        <p className={styles.desc}>
          During my 5-month internship at GITS Chennai, I developed 
          REST APIs, built enterprise features using Spring Boot, and 
          generated structured reports with Jaspersoft iReport — all 
          in a real Agile environment.
        </p>
        <div className={styles.info}>
          <div className={styles.infoItem}>
            <span>Name</span>
            <p>Denshiya M</p>
          </div>
          <div className={styles.infoItem}>
            <span>Email</span>
            <p>denshiyamoses04@gmail.com</p>
          </div>
          <div className={styles.infoItem}>
            <span>Location</span>
            <p>Chennai</p>
          </div>
          <div className={styles.infoItem}>
            <span>Experience</span>
            <p>5 Months Internship</p>
          </div>
        </div>
        <a href="#contact" className={styles.btn}>Let's Talk</a>
      </div>
    </section>
  )
}

export default About