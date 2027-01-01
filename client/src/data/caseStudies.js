export const caseStudies = [
  {
    id: 'knightfall-chess',
    projectId: 'knightfall',
    learned: 'Testing the move generator against known counts first made everything built on top of it easier to trust.',
    change: 'I would measure playing strength earlier, so each change to the engine could be compared.',
    problem:
      'A chess web app where the rules engine, computer opponent and piece artwork are all written from scratch, with React and React DOM as the only runtime dependencies. Chess has many edge cases, so the move generator has to be demonstrably correct before anything built on it can be trusted.',
    solution:
      'Legal moves are checked against published perft node counts for six test positions. The computer opponent uses alpha-beta search with a transposition table, quiescence and null-move pruning, and runs in a Web Worker. Around that sit five difficulty levels, clocks, PGN and FEN import, an analysis board and an evaluation bar, backed by a Vitest suite and CI on GitHub Actions.',
    image: '/screenshots/knightfall/game.webp',
    screenshots: [
      { src: '/screenshots/knightfall/setup.webp', alt: 'Knightfall start screen with the board, difficulty levels and time controls', caption: 'Setting up a game against the computer' },
      { src: '/screenshots/knightfall/game.webp', alt: 'Knightfall board after three moves each, with the move list and opening name', caption: 'A game in progress against the Club level' },
    ],
    title: 'Knightfall: a chess app built from scratch',
    context: 'Solo project, playable in the browser',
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
      { label: 'Source on GitHub', href: 'https://github.com/TfxNexus/knightfall-chess' },
    ],
  },
  {
    id: 'pet-clinic',
    projectId: 'pet-clinic',
    problem:
      'The Pet Clinic Release 2.0 candidate needed an independent verdict on whether it was ready to ship.',
    solution:
      'Our team of 5 planned the testing, automated key scenarios with Selenium WebDriver in Java and Maven and with Katalon BDD feature files, load tested with JMeter at 1, 10, 25 and 50 users, tracked tests and defects in Jira with QAlity, and presented a release recommendation to the client.',
    image: '/photos/pet-clinic.webp',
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
    projectId: 'rmit-store-pipeline',
    problem:
      'A Django and Vue e-commerce app needed an automated way to build, test and deploy it, delivered in a 4-week group DevOps hackathon.',
    solution:
      'A Jenkins pipeline builds and ships the app, Docker containers package the Django and Vue services, Ansible configures the servers, CloudFormation makes the infrastructure repeatable, and containers are orchestrated with Swarm or Kubernetes.',
    image: '/photos/rmit-store-pipeline.webp',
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
    projectId: 'rentxe',
    problem:
      'A team software engineering project had to be delivered in milestones, with its documentation and AI usage disclosure kept in the repository.',
    solution:
      'Documentation is committed alongside the code at each milestone, the team keeps an AI usage statement plus a log per team member, and decisions are driven by GitHub issues and meeting minutes.',
    image: '/photos/rentxe.webp',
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
    projectId: 'sql-database',
    problem:
      'A backend system needed a database design, and the database had to connect to a frontend application.',
    solution:
      'I designed the database tables and views and worked on connecting the database to a frontend application. Built with a friend in 2024.',
    image: '/photos/sql-database.webp',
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
  {
    "id": "deepforge",
    "projectId": "deepforge",
    learned: 'Balance is easier to reason about when the formulas live apart from the screen and a simulator can play for me.',
    change: 'I would set up the simulator before adding bonuses, so pacing problems show up sooner.',
    "problem": "An idle game has to reward both tapping and waiting, without the numbers running away.",
    "solution": "Formulas live in their own file, shared by the game, the automated tests and a pacing simulator, so balance changes can be checked without playing for hours.",
    "image": '/screenshots/deepforge/crew.webp',
    screenshots: [
      { src: '/screenshots/deepforge/early.webp', alt: 'Deepforge mine with three hired heroes, the others still as shadows, and the hero shop', caption: 'Early game, with the first three heroes' },
      { src: '/screenshots/deepforge/crew.webp', alt: 'All nine Deepforge heroes at work in the blue Crystal Vault, with the output of each one', caption: 'The full crew in the Crystal Vault' },
      { src: '/screenshots/deepforge/quests.webp', alt: 'Deepforge Quests tab with the weekend event, an expedition and daily quests', caption: 'Weekend event, expeditions and daily quests' },
      { src: '/screenshots/deepforge/relics.webp', alt: 'Deepforge Relics tab with 8 of 12 relics found, in the Sunken Garden', caption: 'Relics, in the first of the endless zones' },
    ],
    "title": "Deepforge: an idle mining game",
    "context": "Solo project, plays in the browser",
    "summary": "An idle mining game in plain HTML, CSS and JavaScript, with no build step.",
    "highlights": [
      "Nine heroes with unlockable story chapters, crew bonds and foreman bonuses",
      "Six handmade zones, then new ones generated forever",
      "Two reset layers: Ascension and Transcend",
      "Expeditions, daily quests, relics and a different event every weekend",
      "Offline earnings, installable as a PWA",
      "Optional Firebase accounts, cloud saves and leaderboard"
    ],
    "flow": [
      "Game data",
      "Rules",
      "Simulator and tests",
      "GitHub Pages"
    ],
    "tech": [
      "JavaScript",
      "HTML",
      "CSS",
      "Firebase"
    ],
    "links": [
      {
        "label": "Source on GitHub",
        "href": "https://github.com/TfxNexus/Deepforge"
      }
    ]
  },
  {
    "id": "wildlands",
    "projectId": "wildlands",
    demo: { src: '/demos/wildlands.mp4', poster: '/demos/wildlands.webp', version: '3.1' },
    learned: 'Doing something I find fun is a much better motivation than anything else. I really like Wildlands, and building it was fun.',
    change: 'I would get more people to play it early and let their feedback decide what to improve next.',
    "problem": "The world has no edges, but the same seed must always give the same world, and a saved game must load it unchanged.",
    "solution": "Every tile is worked out from the seed and its position alone, with layers of simplex noise for height, heat and moisture. Parts of the world can then be made in any order, and a save only needs the seed and what changed. A generator version keeps older saves on their old map.",
    "image": '/screenshots/wildlands/village.webp',
    screenshots: [
      { src: '/screenshots/wildlands/village.webp', alt: 'Wildlands character by the well of a village, with houses, status bars, clock and minimap', caption: 'A village to visit and trade with' },
      { src: '/screenshots/wildlands/crystals.webp', alt: 'Wildlands cave with glowing purple crystals, an underground river and old bookshelves', caption: 'The crystal fields, deep underground' },
      { src: '/screenshots/wildlands/reef.webp', alt: 'Wildlands character on a raft above a coral reef, with a sunken ship in clear water', caption: 'A reef and a sunken ship, seen from the raft' },
      { src: '/screenshots/wildlands/dive.webp', alt: 'Wildlands character swimming between corals on the sea floor, with an air bar', caption: 'Diving to the sea floor before the air runs out' },
      { src: '/screenshots/wildlands/settlement.webp', alt: 'Wildlands settlement page with ten settlers, their needs and the jobs to choose from', caption: 'Your own town, where settlers have needs and jobs' },
      { src: '/screenshots/wildlands/crafting.webp', alt: 'Wildlands crafting menu with recipes sorted into tools, building, weapons, armour and food', caption: 'The crafting menu' },
    ],
    "title": "Wildlands: a pixel-art survival game",
    "context": "Solo project, Windows download",
    "summary": "A Godot 4 survival game in an endless generated world. Gather, craft, build a home and last as long as you can.",
    "highlights": [
      "Endless world from one seed, with seven biomes, caves and two bosses",
      "Hunger, thirst and body temperature, with crafting, building, fishing and nights to survive",
      "Creative mode with brushes, copy and paste, undo and blueprints",
      "Items, recipes and creatures defined in JSON",
      "In the newest build (3.1, not released yet): villages, farming, your own town with settlers, raids and trade, and a sea to dive in"
    ],
    "flow": [
      "Seed",
      "World generator",
      "Gather and craft",
      "Build a home"
    ],
    "tech": [
      "Godot 4",
      "GDScript"
    ],
    "links": [
      {
        "label": "Download",
        "href": "https://github.com/TfxNexus/Wildlands/releases"
      },
      {
        "label": "Source on GitHub",
        "href": "https://github.com/TfxNexus/Wildlands"
      }
    ]
  },
]

export const getCaseStudy = id => caseStudies.find(c => c.id === id)

// Optional fields per case study, rendered on /projects/:id when present:
//   screenshots: [{ src: '/screenshots/<id>/home.png', alt: 'What the image shows', caption: 'Optional' }]
//   links: [{ label, href, internal? }]
