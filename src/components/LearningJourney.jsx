
import './LearningJourney.css';

const journey = [
  {
    period: '2018 – 2021',
    title: 'Software Engineering Foundations',
    company: 'Virtusa',
    type: 'Professional Experience',
    description:
      'Built software engineering foundations and developed experience working on enterprise technology projects.',
    skills: ['Software Engineering', 'Java', 'Problem Solving'],
  },
  {
    period: '2021 – 2022',
    title: 'Test Automation Engineering',
    company: 'Publicis Sapient',
    type: 'Professional Experience',
    description:
      'Developed test automation capabilities and strengthened quality engineering practices.',
    skills: ['Test Automation', 'Selenium', 'Java'],
  },
  {
    period: '2022 – April 2025',
    title: 'Enterprise Engineering',
    company: 'IBM',
    type: 'Professional Experience',
    description:
      'Continued building enterprise engineering experience and strengthening technical problem-solving skills.',
    skills: ['Engineering', 'Automation', 'Enterprise Systems'],
  },
  {
    period: 'June 2025 – Present',
    title: 'FinTech & Payment Engineering',
    company: 'Barclays',
    type: 'Professional Experience',
    description:
      'Working on payment gateway and merchant workflows, building automation solutions and improving release efficiency.',
    skills: ['Payment Gateways', 'Java', 'Selenium', 'CI/CD'],
  },
  {
    period: '2025 – Present',
    title: 'AI Engineering & FDE Journey',
    company: 'Continuous Learning & Building',
    type: 'Learning & Projects',
    description:
      'Expanding into Python, FastAPI, PostgreSQL, LangChain and LangGraph while building practical AI-powered applications.',
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'LangChain', 'LangGraph'],
  },
];

function LearningJourney() {
  return (
    <section
      id="learning-journey"
      className="learning-journey-section"
      aria-labelledby="journey-title"
    >
      <div className="section-heading">
        <p className="eyebrow">GROWTH & CONTINUOUS LEARNING</p>

        <h2 id="journey-title">
          My engineering <span>evolution.</span>
        </h2>

        <p className="skills-intro">
          From software engineering and test automation
          to FinTech systems and AI-powered applications —
          a journey of continuous learning and building.
        </p>
      </div>

      <div className="journey-timeline">
        {journey.map((item, index) => (
          <article className="journey-item" key={item.title}>
            <div className="journey-marker">
              <span>{String(index + 1).padStart(2, '0')}</span>
            </div>

            <div className="journey-card">
              <div className="journey-card-header">
                <span className="journey-period">
                  {item.period}
                </span>

                <span className="journey-type">
                  {item.type}
                </span>
              </div>

              <h3>{item.title}</h3>

              <p className="journey-company">
                {item.company}
              </p>

              <p className="journey-description">
                {item.description}
              </p>

              <div className="journey-skills">
                {item.skills.map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LearningJourney;

