import profile from '../data/profile.json'

// English is the source of truth. Every key here must also exist in vi.js (a test checks).
// Use {name} for values that are filled in at runtime.
export default {
  'lang.switch': 'Switch to Vietnamese',
  'lang.short': 'VI',

  'nav.home': 'Home', 'nav.about': 'About', 'nav.projects': 'Projects', 'nav.games': 'Games', 'games.label': 'Player profile', 'games.title': 'Games', 'games.intro': 'Where I compete, what I climb, and what I film. Every card opens my own profile.', 'games.head.country': 'Country rank', 'games.head.acc': 'Accuracy', 'games.group.osu': 'Main game: osu!', 'games.group.ladders': 'Competitive ladders', 'games.group.levels': 'Account levels', 'side.latest': 'Latest devlog', 'graph.title': 'Progress over time', 'graph.chess': 'Chess.com rating by month', 'graph.daily': 'Daily tracking', 'graph.collecting': 'Collecting data. The line appears after two entries.', 'graph.empty': 'No data yet.', 'graph.table': 'Show as table', 'graph.updated': 'Last update', 'graph.lower': 'Lower is better', 'graph.range': 'Range', 'graph.all': 'All', 'graph.view': 'View', 'graph.view.line': 'Line', 'graph.view.area': 'Area', 'graph.view.table': 'Table', 'graph.scale': 'Scale', 'graph.fit': 'Fit data', 'graph.zero': 'From zero', 'detail.release': 'Latest release', 'detail.updated': 'Last updated', 'detail.learned': 'What I learned', 'detail.change': 'What I would change', 'perft.title': 'Perft lab', 'perft.intro': "Knightfall's move generator runs in your browser and counts every possible position. A tick means it matches the published count.", 'perft.position': 'Position', 'perft.depth': 'Depth', 'perft.run': 'Run', 'perft.stop': 'Stop', 'island.title': 'Island previewer', 'island.intro': 'Type a seed to see an island built from the Wildlands climate rules. This is a browser demo, so it will not match the same seed in the game.', 'island.seed': 'Seed', 'island.random': 'Random', 'island.water': 'Water', 'island.sand': 'Beach', 'island.grass': 'Grass', 'island.forest': 'Forest', 'island.rock': 'Mountain', 'island.snow': 'Snow', 'island.swamp': 'Swamp', 'island.desert': 'Desert', 'journey.title': 'The journey', 'journey.note': 'About 750 km in a straight line. Pick a city to see what happened there.', 'journey.bangkok': 'Bangkok', 'journey.saigon': 'Ho Chi Minh City', 'achievement.title': 'Achievements', 'achievement.games': 'Off the clock: visited Games', 'achievement.history': 'Time traveller: read my history', 'achievement.blog': 'Reader: opened a devlog post', 'achievement.deepforge': 'Miner: entered Deepforge', 'achievement.chess': 'Challenger: opened Knightfall', 'achievement.perft': 'Node counter: ran the perft lab', 'achievement.island': 'Explorer: made an island', 'achievement.all': 'Completionist: found everything', 'palette.type.project': 'Project', 'palette.type.post': 'Post', 'games.head.osu': 'osu! global rank', 'games.head.fortnite': 'Fortnite peak', 'games.head.chess': 'Chess.com bullet', 'games.head.youtube': 'YouTube subscribers', 'games.state.live': 'Live', 'games.state.saved': 'Saved', 'games.state.loading': 'Updating', 'nav.resume': 'Resume',
  'nav.history': 'History', 'nav.devlog': 'Devlog', 'nav.chess': 'Chess', 'nav.contact': 'Contact',
  'nav.main': 'Main', 'nav.palette': 'Open command palette', 'nav.menu': 'Toggle menu',

  'chess.heading': 'Play chess', 'chess.frame': 'Knightfall chess game', 'chess.newTab': 'Open the game in a new tab',

  'theme.toLight': 'Switch to light mode', 'theme.toDark': 'Switch to dark mode', 'theme.light': 'Light', 'theme.dark': 'Dark',

  'footer.nav': 'Footer', 'footer.email': 'Email', 'footer.github': 'GitHub',

  'palette.label': 'Command palette', 'palette.placeholder': 'Jump to a page or link', 'palette.search': 'Search commands',
  'palette.empty': 'No matches. Try "resume" or "github".',
  'palette.home': 'Go to Home', 'palette.about': 'Go to About', 'palette.projects': 'Go to Projects',
  'palette.resume': 'Go to Resume', 'palette.history': 'Go to History', 'palette.chess': 'Play chess',
  'palette.download': 'Download resume (PDF)', 'palette.github': 'Open GitHub', 'palette.osu': 'Open osu! profile', 'palette.youtube': 'Open YouTube',

  'side.status': 'Status', 'side.rightNow': 'Right now', 'side.open': 'Open to internships', 'side.studying': 'Studying IT at RMIT',
  'side.city': 'Ho Chi Minh City, {time}', 'side.osu': 'osu! since 2018', 'side.profile': 'Profile', 'side.email': 'Email me',
  'side.resume': 'Resume PDF', 'side.links': 'Links', 'side.osuLink': 'osu! profile',

  'profile.tagline': profile.tagline,
  'profile.bio': profile.bio,

  'credits.title': 'Photo credits', 'credits.note': 'These photos illustrate the games, places and topics. They are cropped and resized, and their authors do not endorse this site. Project screenshots are my own, and the osu! images come from my YouTube videos.',
  'home.sec.work': 'Games I built', 'home.work.title': 'Games I built',
  'home.work.knightfall': 'A chess app on a rules engine and AI I wrote from scratch. Play the computer, solve puzzles, or play rated matches online.',
  'home.work.deepforge': 'An idle mining game for your phone. Hire nine miners, forge upgrades and dig deeper, even offline.',
  'home.work.wildlands': 'A pixel-art survival game in a world that never ends. Explore, craft, build a home and last the night.',
  'home.goTo': 'Go to {label}', 'home.gallery': 'Worlds I live in',
  'home.sec.intro': 'Intro', 'home.sec.origin': 'My story',
 'home.sec.gaming': 'Beyond the code', 'home.sec.next': "What's next",
  'home.viewProjects': 'View projects', 'home.viewResume': 'View resume', 'home.getInTouch': 'Get in touch', 'home.history': 'My history',
  'home.fact.born': 'Born', 'home.fact.bornValue': '2006',
 'home.fact.birthplaceValue': 'Bangkok, Thailand',

  'home.origin.title': 'Born in Bangkok, raised in Vietnam',
  'home.origin.p1': 'I was born in Bangkok, Thailand to Vietnamese parents who both hold American passports. I grew up there until my family moved to Ho Chi Minh City in 2020.',

  'home.dev.title': 'How I got into code',
  'home.dev.p': "I started with HTML and CSS because I wanted to build things from scratch. Since then I've moved on to React, Node and SQL, and built a backend database project with a friend, worked on group projects at RMIT, and made this site.",
 'home.rmit.title': '50% RMIT scholarship',
  'home.rmit.p': 'I started my Bachelor of Information Technology at RMIT University in October 2024 with a 50% merit scholarship.',
  'home.gaming.title': 'Competitive gaming',
  'home.gaming.before': "I've played osu! competitively since 2018, and it taught me to practise deliberately and stay calm under pressure. Live stats for osu!, Valorant, Fortnite and more are on the ",
  'home.gaming.link': 'games page', 'home.gaming.after': '.',
  'home.next.title': 'Looking for an internship',
  'home.next.p': "I want to work on real products with a team. I'm comfortable with React, Node and SQL, and I've tested and deployed projects in group work at RMIT.",
  'home.next.see': 'See my work →',

  'about.profile': 'Profile', 'about.aboutMe': 'About me', 'about.academic': 'Academic achievement',
  'about.scholarship': '50% Merit Scholarship, RMIT University',
  'about.scholarshipP': 'I started at RMIT University in October 2024 on a 50% merit scholarship.',
  'about.skills': 'Skills', 'about.getInTouch': 'Get in touch',
  'about.group.frontend': 'Frontend', 'about.group.backend': 'Backend and data', 'about.group.tools': 'Tools',
  'about.group.testing': 'Testing and DevOps (coursework)',

  'projects.label': 'Projects', 'projects.title': 'What I build',
  'projects.intro': "Games, web apps and team projects I've built.",
  'projects.cat.Projects': 'Projects', 'projects.cat.Games': 'Games', 'projects.cat.Hobbies': 'Hobbies',
  'projects.sub.All': 'All', 'projects.sub.Rhythm': 'Rhythm', 'projects.sub.Shooter': 'Shooter', 'projects.sub.Minecraft': 'Minecraft',
  'projects.sub.RPG': 'RPG', 'projects.sub.Strategy': 'Strategy',
  'projects.search': 'Search...', 'projects.items': '{n} items', 'projects.loadMore': 'Load more ({n} remaining)',
  'card.source': 'Source', 'card.visit': 'Visit', 'card.caseStudy': 'Case study', 'card.private': 'Private repo, request access',
  'card.loading': 'Loading...', 'card.offline': 'Live stats are offline right now.', 'card.saved': 'Live stats are unavailable, showing the last saved numbers',
  'card.stats': 'Stats', 'card.viewProfile': 'View profile',

  'github.title': 'GitHub', 'github.updating': 'Updating', 'github.live': 'Live', 'github.stale': 'Live, last good copy',
  'github.snapshot': 'Saved snapshot', 'github.pushed': 'Pushed {date}', 'github.more': 'See everything on GitHub ↗',
  'github.caption': '{n} pushes in the last 12 weeks',
  'github.chart': 'Pushes per week over the last 12 weeks, oldest first: {list}. {n} in total.',

  'resume.label': 'Resume', 'resume.title': 'Resume', 'resume.download': 'Download PDF', 'resume.experience': 'Experience',
  'resume.education': 'Education', 'resume.caseStudies': 'Case studies', 'resume.skills': 'Skills',
  'case.read': 'Read the case study →', 'case.stages': 'Stages',

  'detail.back': 'All projects', 'detail.problem': 'The problem', 'detail.solution': 'The solution', 'detail.flow': 'How it fits together',
  'detail.did': 'What I did', 'detail.screenshots': 'Screenshots', 'detail.tech': 'Tech', 'detail.links': 'Links',

  'history.label': 'Timeline', 'history.title': 'My history',
  'history.intro': 'From Bangkok to Ho Chi Minh City, and from HTML to full-stack projects.', 'history.more': 'To be continued...',
  'history.e0.date': '2006', 'history.e0.title': 'Born in Bangkok, Thailand', 'history.e0.text': 'Born in Bangkok to Vietnamese parents who hold American passports.',
  'history.e1.date': '2010', 'history.e1.title': 'Early childhood in Bangkok', 'history.e1.text': 'Grew up in Bangkok and went to school there.',
  'history.e2.date': '2014', 'history.e2.title': 'First steps into gaming', 'history.e2.text': 'Started playing video games, mostly casual ones at first.',
  'history.e3.date': '2018', 'history.e3.title': 'Discovered osu!', 'history.e3.text': 'Started playing osu! competitively. It has been my main game ever since.',
  'history.e4.date': '2020', 'history.e4.title': 'Moved to Vietnam', 'history.e4.text': 'My family moved from Bangkok to Ho Chi Minh City.',
  'history.e5.date': '2021', 'history.e5.title': 'Started coding', 'history.e5.text': 'Wrote my first HTML and CSS.',
  'history.e6.date': '2023', 'history.e6.title': 'Reached Fortnite Unreal rank', 'history.e6.text': 'Reached Unreal, the top rank in Fortnite Ranked.',
  'history.e7.date': '2023', 'history.e7.title': 'Started YouTube channel', 'history.e7.text': 'Launched @TfxNexusOsu to share osu! gameplay and gaming highlights. It now has over 1,000 subscribers.',
  'history.e8.date': '2024', 'history.e8.title': 'Backend project', 'history.e8.text': 'Built a SQL database with a friend for a backend project: tables, views and a connection to a frontend.',
  'history.e9.date': 'October 2024', 'history.e9.title': 'Started at RMIT University', 'history.e9.text': 'Began my degree at RMIT with a 50% merit scholarship.',
  'history.e10.date': 'Now', 'history.e10.title': 'Studying and building', 'history.e10.text': 'Working on projects, studying at RMIT and looking for an internship.',

  'blog.label': 'Devlog', 'blog.title': 'Notes from building things', 'blog.intro': 'Short write-ups on web apps, games and a chess engine.',
  'blog.rss': 'RSS feed', 'blog.empty': 'No posts yet.', 'blog.read': '{n} min read', 'blog.tags': 'Tags', 'blog.back': 'All posts',

  'contact.label': 'Contact', 'contact.title': 'Say hello',
  'contact.introBefore': 'Questions, internship opportunities or just a chat about chess or osu!. You can also email me at ',
  'contact.introAfter': '.',
  'contact.name': 'Name', 'contact.email': 'Email', 'contact.emailHint': 'So I can reply. I will not add you to any list.', 'contact.message': 'Message',
  'contact.honeypot': 'Leave this field empty', 'contact.send': 'Send message', 'contact.sending': 'Sending',
  'contact.statusSending': 'Sending your message...', 'contact.statusSent': 'Thanks, your message is on its way. I usually reply within a few days.',
  'contact.statusFix': 'Please fix the highlighted fields.', 'contact.statusFail': 'Something went wrong. Please try again.',
  'contact.statusOffline': 'Could not reach the server. It may be waking up, so try again in a moment.',
  'contact.statusBusy': 'Too many messages. Please try again later.', 'contact.statusDown': 'The contact form is not available right now. Please email me directly.',
  'contact.err.nameRequired': 'Enter your name.', 'contact.err.nameLong': 'Keep your name under {n} characters.',
  'contact.err.emailRequired': 'Enter your email address.', 'contact.err.emailInvalid': 'Enter a valid email address.',
  'contact.err.messageShort': 'Write at least {n} characters.', 'contact.err.messageLong': 'Keep your message under {n} characters.',

  'detail.demo': 'Gameplay video of version {name}, without sound', 'detail.demoNote': 'This video and the screenshots are from version {name}, the newest build, which is not released yet. The places were visited with creative mode.',

  'stat.Global rank': 'Global rank', 'stat.Country rank': 'Country rank', 'stat.PP': 'PP', 'stat.Accuracy': 'Accuracy', 'stat.ELO': 'ELO', 'stat.Win rate': 'Win rate', 'stat.Best streak': 'Best streak', 'stat.Rank': 'Rank', 'stat.Ranked PB': 'Ranked PB', 'stat.Ranked wins': 'Ranked wins', 'stat.Rapid': 'Rapid', 'stat.Blitz': 'Blitz', 'stat.Bullet': 'Bullet', 'stat.Trophies': 'Trophies', 'stat.Best': 'Best', 'stat.Wins': 'Wins', 'stat.Level': 'Level', 'stat.Town Hall': 'Town Hall', 'stat.War stars': 'War stars', 'stat.Subscribers': 'Subscribers', 'stat.Videos': 'Videos', 'stat.Views': 'Views', 'stat.Tag': 'Tag', 'stat.Peak Rank': 'Peak Rank', 'stat.AR Level': 'AR Level', 'stat.Equilibrium': 'Equilibrium', 'stat.Inter-Knot Level': 'Inter-Knot Level',
  'metric.osu.pp': 'osu! pp', 'metric.osu.rank': 'osu! rank', 'metric.osu.countryRank': 'osu! country rank', 'metric.osu.accuracy': 'osu! accuracy', 'metric.youtube.subscribers': 'YouTube subscribers', 'metric.youtube.views': 'YouTube views', 'metric.draftout.elo': 'Draftout ELO', 'metric.mcsr.elo': 'MCSR ELO',
  'graph.months': '{n}M', 'graph.year': '1Y', 'graph.days': '{n}D', 'projects.sub.Content Creation': 'Content Creation', 'perft.start': 'Start position', 'resume.sphere': 'Skills. Drag to rotate, hover a skill to see related projects.', 'card.privateHint': 'The repository is private. Email to request access.', 'github.stars': 'stars', 'nav.skip': 'Skip to content', 'title.home': 'Johnny Tran | Web & Games Developer', 'title.notFound': 'Page not found',

  'results.title': 'Chess results by colour', 'results.all': 'All', 'results.white': 'White', 'results.black': 'Black',
  'results.win': 'Win', 'results.draw': 'Draw', 'results.loss': 'Loss', 'results.class': 'Time control', 'results.color': 'Colour',
  'results.source': 'Chess.com, {n} rated standard games since {since} · Last update: {date}',
  'results.how': 'How I win', 'results.checkmated': 'Checkmate', 'results.timeout': 'On time', 'results.resigned': 'Resignation', 'results.abandoned': 'Opponent left',

  'skillmap.title': 'Skills across projects', 'skillmap.intro': 'Pick a project or a skill to see what connects to it.', 'skillmap.projects': 'Projects', 'skillmap.skills': 'Skills', 'skillmap.links': '{name}, connected to: {list}',

  'langs.title': 'What the code is written in', 'langs.source': 'Share of code size in my public repositories, from GitHub · Last update: {date}', 'langs.repo': 'Repository', 'langs.lang': 'Language', 'langs.share': 'Share', 'langs.size': 'Size',

  'levels.title': 'Are the levels really different?', 'levels.intro': 'The five levels played each other. Each square is the score of the level on the left against the level on top: wins plus half of the draws.',
  'levels.level': 'Level', 'levels.pick': 'Pick a square to see the games.', 'levels.detail': '{a} against {b}: {w} won, {d} drawn, {l} lost in {n} games.',
  'levels.note': 'Games were played with shorter thinking times. Strong against Master is close, and 20 games are too few to be sure which is better.',

  'notfound.label': 'Error', 'notfound.text': "This page doesn't exist.", 'notfound.back': 'Back to home',
}
