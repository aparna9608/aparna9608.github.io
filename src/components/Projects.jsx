
import { useState } from 'react';
import projects from '../data/projects';
import ProjectCaseStudy from './ProjectCaseStudy';

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Display the selected project's case study.
  if (selectedProject) {
    return (
      <ProjectCaseStudy
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    );
  }

  return (
    <section id="projects" className="projects-section">
      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>

        <h2>
          Building solutions that <span>matter.</span>
        </h2>

        <p className="skills-intro">
          Engineering projects focused on solving practical
          business problems through backend systems,
          automation and AI.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-number">
              {String(project.id).padStart(2, '0')} / {project.category}
            </div>

            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <p
              className={`project-status ${
                project.status === 'Completed'
                  ? 'status-completed'
                  : 'status-development'
              }`}
            >
              {project.status}
            </p>

            <div className="project-actions">
              <button
                type="button"
                className="project-case-study-link"
                onClick={() => setSelectedProject(project)}
                aria-label={`View Case Study: ${project.name}`}
              >
                View Case Study →
              </button>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Explore ${project.name} repository on GitHub`}
                >
                  Explore Repository ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
