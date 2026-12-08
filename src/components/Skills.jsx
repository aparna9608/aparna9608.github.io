
function Skills() {
  const skills = [
    {
      icon: '⌨️',
      title: 'Programming',
      description: 'Python · Java · TypeScript · JavaScript',
    },
    {
      icon: '🤖',
      title: 'AI Engineering',
      description: 'LangChain · LangGraph · LLMs · AI Agents',
    },
    {
      icon: '⚙️',
      title: 'Backend Engineering',
      description: 'FastAPI · REST APIs · PostgreSQL · SQLAlchemy',
    },
    {
      icon: '🧪',
      title: 'Test Automation',
      description: 'Selenium · Playwright · Cypress · Rest Assured',
    },
    {
      icon: '🚀',
      title: 'DevOps & CI/CD',
      description: 'Docker · Jenkins · Git · Maven',
    },
    {
      icon: '📊',
      title: 'Performance Engineering',
      description: 'JMeter · Gatling · API Performance Testing',
    },
  ];

  return (
    <section id="skills" className="skills-section">

      <div className="section-heading">
        <p className="eyebrow">MY TECH STACK</p>
        <h2>
          Tools I use to <span>build solutions.</span>
        </h2>
        <p className="skills-intro">
          Combining software engineering, automation
          and AI to solve complex business problems.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.title}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
