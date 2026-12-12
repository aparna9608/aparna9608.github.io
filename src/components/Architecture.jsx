
import './Architecture.css';

const architectureLayers = [
  {
    number: '01',
    title: 'API Layer',
    technology: 'FastAPI · Pydantic',
    description:
      'Exposes REST endpoints, validates incoming requests and coordinates customer investigation operations.',
  },
  {
    number: '02',
    title: 'Workflow Orchestration',
    technology: 'LangGraph',
    description:
      'Coordinates investigation steps, manages workflow state and controls the execution of the investigation.',
  },
  {
    number: '03',
    title: 'Data Layer',
    technology: 'PostgreSQL · SQLAlchemy',
    description:
      'Persists customer information and supports database operations used by the application.',
  },
  {
    number: '04',
    title: 'AI Integration',
    technology: 'LangChain · OpenRouter',
    description:
      'Connects the application to an LLM for AI-assisted customer investigation and diagnosis.',
  },
  {
    number: '05',
    title: 'Quality Engineering',
    technology: 'Pytest · API Testing',
    description:
      'Validates application behaviour through automated tests and repeatable verification.',
  },
];

function Architecture() {
  return (
    <section id="architecture" className="architecture-section">
      <div className="section-heading">
        <p className="eyebrow">ENGINEERING APPROACH</p>
        <h2>
          From business problem to <span>system architecture.</span>
        </h2>
        <p className="skills-intro">
          How I approach building an AI-enabled backend system,
          using my FDE Customer Platform as an example.
        </p>
      </div>

      <div className="architecture-overview">
        <div className="architecture-project-label">
          FDE CUSTOMER PLATFORM
        </div>

        <div className="architecture-flow">
          <div className="architecture-entry">
            <span>INPUT</span>
            <strong>Customer Investigation Request</strong>
          </div>

          <div className="architecture-connector">↓</div>

          {architectureLayers.map((layer) => (
            <div className="architecture-layer" key={layer.number}>
              <div className="architecture-layer-number">
                {layer.number}
              </div>

              <div className="architecture-layer-content">
                <h3>{layer.title}</h3>
                <span>{layer.technology}</span>
                <p>{layer.description}</p>
              </div>
            </div>
          ))}

          <div className="architecture-connector">↓</div>

          <div className="architecture-entry architecture-output">
            <span>OUTPUT</span>
            <strong>Investigation Result and Diagnosis</strong>
          </div>
        </div>

        <p className="architecture-note">
          High-level conceptual view of the project's technical
          components. The layers describe responsibilities, not
          a verified sequential execution trace.
        </p>
      </div>
    </section>
  );
}

export default Architecture;
