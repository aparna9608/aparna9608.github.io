
import experience from '../data/experience';

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="section-heading">
        <p className="eyebrow">CAREER JOURNEY</p>
        <h2>
          Experience that drives <span>innovation.</span>
        </h2>
      </div>

      <div className="experience-list">
        {experience.map((item) => (
          <div className="experience-card" key={item.id}>
            <p className="experience-date">{item.duration}</p>

            <h3>{item.role}</h3>
            <h4>{item.company}</h4>

            <p>{item.description}</p>

            {item.highlights?.length > 0 && (
              <div className="experience-highlights">
                <h5>Engineering Impact</h5>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            )}

            {item.technologies.length > 0 && (
              <div className="project-tags">
                {item.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
