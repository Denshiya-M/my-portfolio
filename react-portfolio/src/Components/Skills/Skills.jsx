import styles from './Skills.module.css'

const technicalSkills = [
  { name: 'Java', percent: 80 },
  { name: 'JavaScript', percent: 75 },
  { name: 'React JS', percent: 70 },
  { name: 'Spring Boot', percent: 75 },
  { name: 'MySQL', percent: 70 },
  { name: 'REST API', percent: 80 },
  { name: 'HTML', percent: 85 },
  { name: 'CSS', percent: 80 },
]

const professionalSkills = [
  { name: 'Problem Solving', percent: 85 },
  { name: 'Teamwork', percent: 90 },
  { name: 'Communication', percent: 75 },
  { name: 'Quick Learning', percent: 90 },
]

function Skills() {
  return (
    <section className={styles.skills} id="skills">
      <p className={styles.label}>// My Skills</p>
      <h2 className={styles.title}>My <span>Skills</span></h2>

      <div className={styles.skillsGrid}>
        <div className={styles.technicalSkills}>
          <h3>Technical Skills</h3>
          {technicalSkills.map((skill) => (
            <div className={styles.skillItem} key={skill.name}>
              <div className={styles.skillInfo}>
                <span>{skill.name}</span>
                <span>{skill.percent}%</span>
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progress}
                  style={{ width: `${skill.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.professionalSkills}>
          <h3>Professional Skills</h3>
          <div className={styles.circleGrid}>
            {professionalSkills.map((skill) => (
              <div className={styles.circleItem} key={skill.name}>
                <div className={styles.circle}>
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" className={styles.bgCircle} />
                    <circle
                      cx="50" cy="50" r="40"
                      className={styles.fgCircle}
                      strokeDasharray={`${skill.percent * 2.51} 251`}
                    />
                  </svg>
                  <span>{skill.percent}%</span>
                </div>
                <p>{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills