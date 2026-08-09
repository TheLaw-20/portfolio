import './projects.css'
import React from 'react'

const projects = [
  {
    id: '01',
    title: 'Portfolio Site',
    desc: 'A minimalist developer portfolio built with React and Vite. Dark mode, smooth animations, and clean typography.',
    tags: ['React', 'Vite', 'CSS'],
    featured: true,
    link: '#',
  },
  {
    id: '02',
    title: 'E-Commerce App',
    desc: 'Full-stack shopping experience with cart, auth, and payments.',
    tags: ['React', 'Node.js', 'MongoDB'],
    link: '#',
  },
  {
    id: '03',
    title: 'Dashboard UI',
    desc: 'Analytics dashboard with real-time charts and dark theme.',
    tags: ['React', 'Chart.js', 'REST API'],
    link: '#',
  },
  {
    id: '04',
    title: 'Task Manager',
    desc: 'Minimal Kanban-style task manager with drag-and-drop.',
    tags: ['JavaScript', 'CSS', 'LocalStorage'],
    link: '#',
  },
]

function ProjectCard({ project, index }) {
  return (
    <article
      id={`project-card-${project.id}`}
      className={`project-card animate-fade-up delay-${index + 1} ${project.featured ? 'project-card--featured' : ''}`}
      role="article"
      onClick={() => project.link !== '#' && window.open(project.link, '_blank')}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && project.link !== '#' && window.open(project.link, '_blank')}
      aria-label={`View ${project.title} project`}
    >
      <div className='project-card__header'>
        <span className='project-card__number'>{project.id}</span>
        <span className='project-card__arrow' aria-hidden="true">↗</span>
      </div>
      <div className='project-card__body'>
        <div className='project-card__title'>{project.title}</div>
        <p className='project-card__desc'>{project.desc}</p>
      </div>
      <div className='project-card__tags'>
        {project.tags.map(tag => (
          <span key={tag} className='project-card__tag'>{tag}</span>
        ))}
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section className='projects' id="projects" aria-label="Projects section">
      <div className='section-wrapper'>
        <span className='section-label animate-fade-up'>Selected work</span>

        <div className='projects__header'>
          <h2 className='projects__title animate-fade-up delay-1'>
            Things I've<br />built
          </h2>
          <span className='projects__count animate-fade-up delay-1'>
            {projects.length} projects
          </span>
        </div>

        <div className='projects__grid'>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
