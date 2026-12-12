
const projects = [
  {
    id: 1,
    slug: 'setuhaul-logistics',
    category: 'LOGISTICS',
    name: 'SetuHaul Logistics',
    description:
      'Building a logistics-focused platform using backend engineering, workflow automation and AI-driven capabilities.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'LangGraph'],
    github: 'https://github.com/aparna9608',
    status: 'In Development',

    caseStudy: {
      subtitle: 'Engineering a smarter logistics workflow platform',

      problem:
        'Logistics operations involve multiple workflows, coordination steps and information handoffs. The project explores how software and AI-driven workflows can simplify these processes.',

      solution:
        'Designing a backend platform using Python and FastAPI, PostgreSQL for persistent data and LangGraph for workflow orchestration.',

      architecture: [
        'Client / API layer',
        'FastAPI backend',
        'Business workflow layer',
        'LangGraph orchestration',
        'PostgreSQL database'
      ],

      engineeringDecisions: [
        'FastAPI for structured API development.',
        'PostgreSQL for persistent relational data.',
        'LangGraph for orchestrating multi-step workflows.'
      ],

      testing: [
        'API validation using automated tests.',
        'Backend workflow testing.',
        'Database integration testing.'
      ],

      learnings:
        'Designing backend services around business workflows and evaluating where AI orchestration can add practical value.'
    }
  },

  {
    id: 2,
    slug: 'fde-customer-platform',
    category: 'AI ENGINEERING',
    name: 'FDE Customer Platform',
    description:
      'Developed a customer investigation platform integrating FastAPI, PostgreSQL, LangGraph and an LLM-powered diagnosis workflow.',
    technologies: ['LangChain', 'LangGraph', 'FastAPI', 'LLM'],
    github: 'https://github.com/aparna9608',
    status: 'Completed',

    caseStudy: {
      subtitle: 'Building an AI-powered customer investigation workflow',

      problem:
        'Customer investigation workflows can require multiple steps to retrieve customer information, analyze context and produce a diagnosis.',

      solution:
        'Built a FastAPI application integrated with PostgreSQL and LangGraph, with an LLM-powered diagnosis workflow using OpenRouter.',

      architecture: [
        'Client request',
        'FastAPI endpoint',
        'PostgreSQL repository',
        'LangGraph investigation workflow',
        'LLM diagnosis using OpenRouter',
        'Structured investigation response'
      ],

      engineeringDecisions: [
        'FastAPI for REST API development.',
        'PostgreSQL and SQLAlchemy for persistence.',
        'LangGraph for stateful investigation workflows.',
        'OpenRouter for LLM integration.',
        'Pydantic for request and response validation.'
      ],

      testing: [
        'Pytest-based automated tests.',
        'API endpoint validation.',
        'Database integration validation.',
        'Investigation workflow validation.'
      ],

      learnings:
        'Integrating LLMs into backend applications, managing workflow state and building testable AI-powered services.'
    }
  },

  {
    id: 3,
    slug: 'caretech',
    category: 'PRODUCT ENGINEERING',
    name: 'CareTech',
    description:
      'Exploring a technology product focused on solving real-world care coordination challenges through thoughtful engineering.',
    technologies: ['Python', 'AI', 'Product Design'],
    github: 'https://github.com/aparna9608',
    status: 'In Development',

    caseStudy: {
      subtitle: 'Exploring a care coordination technology product',

      problem:
        'Care coordination can involve multiple people, communication steps and information handoffs. The product explores ways technology could simplify these experiences.',

      solution:
        'Developing the product concept and exploring a practical technical architecture for a care coordination platform.',

      architecture: [
        'User experience layer',
        'Backend API layer',
        'Business workflow layer',
        'Data persistence layer',
        'Potential AI-assisted capabilities'
      ],

      engineeringDecisions: [
        'Start with clear user problems and requirements.',
        'Validate workflows before expanding features.',
        'Build modular backend services.',
        'Evaluate AI capabilities based on actual user value.'
      ],

      testing: [
        'Requirements validation.',
        'Workflow testing as features are implemented.',
        'API and integration testing as the backend evolves.'
      ],

      learnings:
        'Understanding product engineering from problem discovery and requirements through architecture and implementation.'
    }
  }
];

export default projects;
