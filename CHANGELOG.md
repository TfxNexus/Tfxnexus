# Changelog

History before these docs were added is in `git log`.

## 2027-01-01

- New graphs: chess results by colour (Games), skills across projects and code languages (Projects), and Knightfall's levels against each other. osu! accuracy and country rank joined the daily graph.
- Gameplay video of the newest Wildlands build on its project page.
- The 3D home scene downloads 22% less, and the page no longer freezes to test the graphics card before it shows.
- Skill labels at the back of the resume sphere are easier to read.
- Unknown pages answer with a real 404. `/chess` and `/deepforge` redirect on the server.
- Removed unused code and files: the hit-circle game, old API helpers and routes, the server copy of `resume.json`, `client/server/`, `tailwind.config.js` and two images. `.kiro/` and `.vscode/` are no longer in the repo.
- New roadmap.
- Wildlands and Deepforge: new screenshots, covers and text that match the games today (endless world, nine heroes). The resume PDF and link preview pictures were remade.
- The devlog post "One seed, one island" has a note saying the world is now endless. Links inside the RSS feed now use full addresses.
- Project descriptions, case studies, education, game stats and filters, GitHub descriptions and browser tab titles are available in Vietnamese. Big titles leave room for Vietnamese accents.

## 2026-12-30

- AI assistants must end every reply that changes code with a `Docs:` line. Removed the unused mini-game from the README.
- Rewrote the AI docs: `AGENTS.md` is now one self-contained brief; the architecture, scope and workflow files are merged into it, and the status, roadmap and decision files are shorter.
- Deleted the broken GitHub Pages copy and its `gh-pages` branch, which caused failed Vercel previews.
- The API moved from Render to its own Vercel project (`tfxnexus-api`).
- Removed the links to the playable Knightfall and Deepforge sites from the case study, resume and README; they point to the case study or source instead.

## 2026-12-29

- Knightfall is on the resume (page and PDF); the web resume shows the scholarship.
- Projects page lists the three team projects, leads with the strongest work and has a shorter technology filter.
- Saved stats come from the newest daily snapshot instead of old hand-written numbers; README numbers refreshed.
- Link previews show each page's own title and image.
- Home gallery: Knightfall image fixed, and every tile opens the matching page.
- Fixed the cut-off map label, an untranslated home page label and the layout jump while pages load.
- Hashed build files are cached for a year; fonts load earlier.
- Removed the old chess copy, the GitHub Pages workflow and character images that never loaded.
- Replaced the generated cover art with real photos and screenshots, credited in the footer; removed the art and its generator script.
- New look: home page with the three games in the hero, stacking showcases, photo tiles and large ranks; bigger headings, rounded cards and a wider project layout on every page.
- New 3D home background: a fly-in through rings, then chess pieces, crystals and voxel islands over a rippling chessboard.
- The home link preview (`og.jpg`) is a photo of the real page.
- Phones: the achievement pop-up no longer covers the stats, small text is larger, and the menu button tells screen readers if it is open and closes with Escape.
- Security updates for client and server packages; removed the unused `cheerio` package from the server.

## 2026-12-25

- The Playwright and Lighthouse workflow can be started by hand.
- Real screenshots on the Knightfall, Deepforge and Wildlands pages and project cards.
- Clash Royale and Clash of Clans endpoints report why they fail (missing key or API error code) and ignore stray spaces in keys.

## 2026-12-23

- Added Deepforge and Wildlands project pages and two devlog posts; refreshed the Knightfall description.
- New roadmap with graph and feature ideas; docs refreshed.
- Added live MCSR Ranked stats; Draftout works without extra configuration; Arknights: Endfield level 60.
- Game cards and README link to my own profiles, with personal descriptions and a live MCSR rank.
- Added a daily stats history job.
- Server project list includes Deepforge and Wildlands, with a test.
- New devlog post on drawing graphs in SVG.
- Vietnamese versions of the devlog posts.
- Filter the devlog by tag.
- Search finds posts and projects. Removed the chess tab and the in-site and linked play options; fixed the perft lab not showing.
- Achievements for exploring the site, stored in the browser.
- Bangkok to Ho Chi Minh City map on the History page.
- Island previewer on the Wildlands page.
- Perft lab on the Knightfall page; reflections for Wildlands, Deepforge and Knightfall.
- Projects: technology filter, release info, demo clip and reflection slots; Deepforge and Wildlands on the resume and README.
- Added chess rating and daily stats graphs to the Games page.
- Removed unused API files and routes; the security header now allows only the live API address.

## Unreleased

### Added
- AI handoff documentation (`AGENTS.md`, `docs/`).

### Changed
- `/chess` frames the live Knightfall app; the old copy in `client/src/chess/` is removed.
