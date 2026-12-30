# Workflow

Local setup is in [DEVELOPMENT.md](DEVELOPMENT.md).

## Checks
```bash
npm run lint
npm test                              # client and server
npm run build
cd client && npm run test:e2e         # needs: npx playwright install chromium
cd client && npm run lighthouse
```

## Common changes
- **New project:** add to `client/src/data/projects.json` (and the server copy if it has a repo), a case study in `caseStudies.js` if wanted, a 960x540 cover at `client/public/photos/<id>.webp` (add its source to `client/src/data/photoCredits.json` unless it is your own), strings in both languages.
- **New post:** add `client/content/posts/<slug>.md` with `title`, `date`, `description` (160 characters max), `tags`.
- **Resume:** edit both `resume.json` copies, run `npm run generate:resume` in `client/`.
- **Social images:** `npm run generate:og`.

- **New graph (planned):** follow the rules under R3 in `ROADMAP.md`; never fill missing data with made-up values.

## CI and deploy
- `ci.yml`: client lint, test, build and server tests on `main` and pull requests.
- `e2e-lighthouse.yml`: Playwright and Lighthouse on pull requests, or run by hand from the Actions tab.
- Two Vercel projects deploy from this repo: `tfxnexus` (`client/`) and `tfxnexus-api` (`server/`). Their settings live in the Vercel dashboard, not in this repo.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org): `type(scope): summary`, imperative and under about 72 characters.

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.

Small changes go straight to the default branch. Use a branch and pull request for risky work.
