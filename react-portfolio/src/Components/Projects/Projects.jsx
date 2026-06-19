import styles from './Projects.module.css'

const projects = [
  {
    icon: '🛰️',
    title: 'AI-Based Land Encroachment Detection & Flood Damage Assessment',
    desc: 'Built an AI system to detect land encroachment and assess flood damage using satellite imagery. Applied VGG16 for deep feature extraction and LSTM for temporal pattern analysis with automated alert generation.',
    tech: ['Python', 'VGG16', 'LSTM', 'OpenCV', 'GDAL'],
  },
  {
    icon: '🗂️',
    title: 'Trainee Directory Management Portal',
    desc: 'Web-based portal to manage trainee records with full CRUD operations. Developed REST APIs and integrated Jaspersoft iReport to generate 7 structured reports — reducing manual reporting effort by ~40%.',
    tech: ['Spring Boot', 'Spring MVC', 'MySQL', 'REST API', 'Jaspersoft'],
  },
]

function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <p className={styles.label}>// My Work</p>
      <h2 className={styles.title}>Latest <span>Projects</span></h2>

      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <div className={styles.card} key={project.title}>
            <div className={styles.cardIcon}>{project.icon}</div>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className={styles.techStack}>
              {project.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects