import styles from './Experience.module.css'

function Experience() {
  return (
    <section className={styles.experience} id="experience">
      <p className={styles.label}>// Work History</p>
      <h2 className={styles.title}>
        My <span>Experience</span>
      </h2>

      <div className={styles.timeline}>
        <div className={styles.timelineItem}>
          <div className={styles.dot}></div>

          <div className={styles.card}>
            <p className={styles.date}>Oct 2025 – Feb 2026</p>

            <h3>Guru Information Technology and Services (GITS)</h3>

            <p className={styles.role}>
              Web Development Intern · Chennai
            </p>

            <ul className={styles.points}>
              <li>
                Developed backend functionalities and REST APIs using Spring
                Boot for a live enterprise project.
              </li>

              <li>
                Built 7 structured reports using Jaspersoft iReport, reducing
                manual reporting effort.
              </li>

              <li>
                Gained hands-on experience in the Software Development Life
                Cycle (SDLC), from requirements gathering to deployment.
              </li>

              <li>
                Collaborated with the development team following Agile
                methodologies in a real-time development environment.
              </li>
            </ul>

            <div className={styles.techStack}>
              <span>Spring Boot</span>
              <span>REST API</span>
              <span>Jaspersoft</span>
              <span>Git</span>
              <span>Agile</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience