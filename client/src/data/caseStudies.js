export const caseStudies = [
  {
    id: 'knightfall-chess',
    image: '/art/chess.svg',
    title: 'Knightfall: a chess app built from scratch',
    context: 'Solo project, playable on this site',
    summary:
      'A chess.com style web app with its own rules engine, computer opponent and piece artwork. The only runtime dependencies are React and React DOM.',
    highlights: [
      'Legal move generation checked against published perft node counts for six test positions',
      'Alpha-beta search with transposition table, quiescence and null-move pruning, running in a Web Worker',
      'Five difficulty levels, clocks, PGN and FEN import, analysis board and evaluation bar',
      'Vitest suite for rules, search and UI, with linting and CI on GitHub Actions',
    ],
    flow: ['Rules engine', 'Search and AI', 'React UI', 'Tests and CI', 'Vercel'],
    tech: ['React', 'JavaScript', 'Vite', 'Web Workers', 'Vitest', 'Algorithms'],
    links: [
      { label: 'Play it now', href: '/chess', internal: true },
      { label: 'Standalone site', href: 'https://knightfall-chess-eight.vercel.app' },
      { label: 'Source on GitHub', href: 'https://github.com/TfxNexus/knightfall-chess' },
    ],
  },
  {
    id: 'pet-clinic',
    image: '/art/pet-clinic.svg',
    title: 'Pet Clinic release testing',
    context: 'Team of 5, software testing course',
    summary:
      'Acted as an independent test consultancy for the Pet Clinic Release 2.0 candidate: planned the testing, automated it, load tested it and wrote the release recommendation.',
    highlights: [
      'Selenium WebDriver automation in Java and Maven across 5+ scenario areas',
      'Katalon BDD feature files for key user journeys',
      'JMeter load tests at 1, 10, 25 and 50 users',
      'Test and defect tracking in Jira with QAlity',
      'Client presentation with a release recommendation',
    ],
    flow: ['Test plan', 'Selenium', 'Katalon BDD', 'JMeter', 'Release recommendation'],
    tech: ['Java', 'Selenium', 'Katalon', 'JMeter', 'Jira', 'Maven'],
  },
  {
    id: 'rmit-store-pipeline',
    image: '/art/ci-pipeline.svg',
    title: 'RMIT Store CI/CD pipeline',
    context: 'Group project, 4-week DevOps hackathon',
    summary:
      'Built an automated build, test and deploy pipeline for a Django and Vue e-commerce app.',
    highlights: [
      'Jenkins pipeline that builds and ships the app',
      'Docker containers for the Django and Vue services',
      'Ansible for server configuration',
      'CloudFormation for repeatable infrastructure',
      'Container orchestration with Swarm or Kubernetes',
    ],
    flow: ['Jenkins', 'Docker', 'Ansible', 'CloudFormation', 'Swarm or Kubernetes'],
    tech: ['Jenkins', 'Docker', 'Ansible', 'CloudFormation', 'Kubernetes', 'Django', 'Vue'],
  },
  {
    id: 'rentxe',
    image: '/art/rentxe.svg',
    title: 'RentXe',
    context: 'Team of 5, software engineering course',
    summary:
      'Team software engineering project delivered in milestones, with documentation and AI usage disclosure kept in the repository.',
    highlights: [
      'Milestone-based delivery with docs committed alongside the code',
      'Team AI usage statement plus a log per team member',
      'Issue and meeting-minute driven decisions on GitHub',
    ],
    tech: ['GitHub'],
  },
  {
    id: 'sql-backend',
    image: '/art/sql-database.svg',
    title: 'SQL backend project',
    context: 'Built with a friend, 2024',
    summary:
      'Designed a SQL database for a backend system and worked on connecting it to a frontend application.',
    highlights: [
      'Database tables and views',
      'Connecting the database to a frontend application',
    ],
    flow: ['Tables', 'Views', 'Frontend connection'],
    tech: ['SQL'],
  },
]
