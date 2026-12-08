
const blogPosts = [
  {
    id: 1,
    slug: 'automation-engineer-to-fde',
    category: 'CAREER JOURNEY',
    title: 'From Automation Engineer to Forward Deployed Engineer',
    excerpt:
      'My transition from enterprise automation engineering towards AI-powered solutions and real-world problem solving.',
    readTime: '6 min read',
    date: '2026-12-08',
    tags: ['FDE', 'Career', 'Engineering'],
    featured: true,
    content: [
      {
        heading: 'The beginning of my engineering journey',
        paragraphs: [
          'My journey began in software testing and automation engineering. Over the years, I worked on enterprise applications, payment gateways, API automation and CI/CD pipelines.',
          'Working on complex systems taught me that quality engineering is not only about finding defects. It is also about understanding business workflows and solving real problems.'
        ]
      },
      {
        heading: 'Why I am exploring FDE',
        paragraphs: [
          'Forward Deployed Engineering brings engineering closer to real customer problems. It combines software development, system integration, product thinking and practical problem solving.',
          'I want to build solutions that go beyond testing individual features and address complete business workflows.'
        ]
      },
      {
        heading: 'What I am building and learning',
        paragraphs: [
          'I am exploring Python, FastAPI, PostgreSQL, LangChain and LangGraph while building AI-powered applications and practical portfolio projects.',
          'My focus is to understand the complete lifecycle: discovering a problem, designing a solution, implementing it, testing it and deploying it.'
        ]
      },
      {
        heading: 'The journey ahead',
        paragraphs: [
          'This transition is a continuous learning process. I plan to share my experiments, technical challenges, engineering decisions and lessons as I build real-world solutions.'
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'building-ai-customer-investigation-platform',
    category: 'AI ENGINEERING',
    title: 'Building an AI Customer Investigation Platform',
    excerpt:
      'Exploring FastAPI, PostgreSQL, LangGraph and LLM-powered workflows to build an intelligent customer investigation platform.',
    readTime: '8 min read',
    date: '2026-12-08',
    tags: ['FastAPI', 'LangGraph', 'PostgreSQL'],
    featured: false,
    content: [
      {
        heading: 'The problem',
        paragraphs: [
          'Customer investigation workflows can involve multiple steps, data sources and decisions. I am exploring how an AI-assisted workflow can make this process more structured.'
        ]
      },
      {
        heading: 'Technology choices',
        paragraphs: [
          'The project explores FastAPI for APIs, PostgreSQL for persistence, and LangGraph for orchestrating investigation workflows.',
          'An LLM can help interpret information and generate investigation insights, while application logic and database records remain responsible for reliable state management.'
        ]
      },
      {
        heading: 'What I am learning',
        paragraphs: [
          'The key learning is that an AI application needs more than an LLM call. It needs validation, persistence, error handling, observability and testing.'
        ]
      }
    ]
  },
  {
    id: 3,
    slug: 'understanding-langgraph-checkpointing',
    category: 'AI AGENTS',
    title: 'Understanding LangGraph Checkpointing',
    excerpt:
      'How checkpointing helps preserve workflow state, resume interrupted executions and manage conversational memory.',
    readTime: '5 min read',
    date: '2026-12-08',
    tags: ['LangGraph', 'AI Agents', 'Persistence'],
    featured: false,
    content: [
      {
        heading: 'What is checkpointing?',
        paragraphs: [
          'Checkpointing saves the state of a LangGraph workflow at defined points during execution. This allows an application to recover or continue a workflow instead of always starting from the beginning.'
        ]
      },
      {
        heading: 'Why does it matter?',
        paragraphs: [
          'For conversational applications, checkpointing can help preserve context across interactions when the graph is configured with a persistent checkpointer and an appropriate thread identifier.'
        ]
      },
      {
        heading: 'An important distinction',
        paragraphs: [
          'Checkpointing is not the same as a general-purpose cache. It stores workflow state for recovery and continuation. A separate cache such as Redis may serve different performance and data-access needs.'
        ]
      }
    ]
  }
];

export default blogPosts;
