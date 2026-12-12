
function CustomerPlatformArchitecture() {
  return (
    <div className="system-architecture">

      <div className="architecture-node client-node">
        <span className="architecture-label">ENTRY POINT</span>
        <h3>Client Request</h3>
        <p>Customer investigation request</p>
      </div>

      <div className="architecture-connector">
        <span>↓</span>
      </div>

      <div className="architecture-node api-node">
        <span className="architecture-label">BACKEND API</span>
        <h3>FastAPI</h3>
        <p>REST endpoint · Pydantic validation</p>
      </div>

      <div className="architecture-connector">
        <span>↓</span>
      </div>

      <div className="architecture-node workflow-node">
        <span className="architecture-label">ORCHESTRATION</span>
        <h3>LangGraph</h3>
        <p>Customer investigation workflow</p>
      </div>

      <div className="architecture-branches">

        <div className="architecture-branch">
          <div className="architecture-connector">
            <span>↓</span>
          </div>

          <div className="architecture-node database-node">
            <span className="architecture-label">DATA LAYER</span>
            <h3>PostgreSQL</h3>
            <p>Customer data · SQLAlchemy</p>
          </div>
        </div>

        <div className="architecture-branch">
          <div className="architecture-connector">
            <span>↓</span>
          </div>

          <div className="architecture-node llm-node">
            <span className="architecture-label">LLM INTEGRATION</span>
            <h3>OpenRouter</h3>
            <p>LLM-powered diagnosis</p>
          </div>
        </div>

      </div>

      <div className="architecture-connector">
        <span>↓</span>
      </div>

      <div className="architecture-node response-node">
        <span className="architecture-label">OUTPUT</span>
        <h3>Investigation Response</h3>
        <p>Structured diagnosis returned by the API</p>
      </div>

      <p className="architecture-disclaimer">
        Conceptual architecture based on the implemented
        technology stack. Exact execution and data flow
        should be verified against the source code.
      </p>

    </div>
  );
}

function ProjectCaseStudy({ project, onBack }) {
  const { caseStudy } = project;

  const isCustomerPlatform =
    project.slug === 'fde-customer-platform';

  return (
    <section className="case-study-section">
      <div className="case-study-container">

        <button
          className="case-study-back"
          onClick={onBack}
        >
          ← Back to projects
        </button>

        <p className="eyebrow">
          {project.category} · CASE STUDY
        </p>

        <h1>{project.name}</h1>

        <p className="case-study-subtitle">
          {caseStudy.subtitle}
        </p>

        <div className="case-study-meta">
          <span>{project.status}</span>
          <span>{project.technologies.join(' · ')}</span>
        </div>

        <div className="case-study-content">

          <section>
            <h2>Business Problem</h2>
            <p>{caseStudy.problem}</p>
          </section>

          <section>
            <h2>Solution Approach</h2>
            <p>{caseStudy.solution}</p>
          </section>

          <section>
            <h2>System Architecture</h2>

            {isCustomerPlatform ? (
              <CustomerPlatformArchitecture />
            ) : (
              <div className="architecture-flow">
                {caseStudy.architecture.map((step, index) => (
                  <div className="architecture-step" key={step}>
                    <span>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            )}

          </section>

          <section>
            <h2>Engineering Decisions</h2>
            <ul>
              {caseStudy.engineeringDecisions.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Testing Strategy</h2>
            <ul>
              {caseStudy.testing.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Key Learnings</h2>
            <p>{caseStudy.learnings}</p>
          </section>

        </div>

        <a
          className="case-study-github"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore GitHub ↗
        </a>

      </div>
    </section>
  );
}

export default ProjectCaseStudy;
