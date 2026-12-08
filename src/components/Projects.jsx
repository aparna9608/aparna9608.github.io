
import projects from '../data/projects';

function Projects() {
  return (
    <section id="projects" className="projects-section">

      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>

        <h2>
          Building solutions that <span>matter.</span>
        </h2>

        <p className="skills-intro">
          A collection of engineering projects focused
          on solving practical business problems.
        </p>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (
          <div className="project-card" key={project.id}>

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

            <p className="project-status">
              {project.status}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore GitHub ↗
            </a>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;
