# Batch C: features 9 to 12

Apply AFTER batches A and B. Unzip over the repo root, then run `npm install --prefix client`
(new dependencies: @vercel/analytics (runtime), @playwright/test and @lhci/cli (dev)).

New server env vars (set on Render): RESEND_API_KEY, CONTACT_TO, CONTACT_FROM (optional),
EVENTS_ADMIN_TOKEN (optional). In Vercel: enable Web Analytics for the project. See README.

## Suggested commits, in order

9. feat: add a contact form with server validation, rate limiting and Resend
   - server/routes/contact.js, server/routes/contact.test.js, server/index.js (router, trust proxy, JSON error handler)
   - client/src/pages/ContactPage.jsx, client/src/lib/contactValidation.js (+ test)
   - client/src/data/siteMeta.js (/contact), client/scripts/generate-sitemap.mjs, client/src/App.jsx (route)
   - client/src/components/Footer.jsx (Contact link), client/public/og/contact.png, client/public/sitemap.xml

10. feat: add Vercel Analytics and a privacy-friendly project click log
   - server/routes/events.js, server/routes/events.test.js, server/index.js (router)
   - client/src/lib/track.js, client/src/lib/track.test.js
   - client/src/App.jsx (Analytics), ProjectCard.jsx, CaseStudies.jsx, GalleryMarquee.jsx, ResumePage.jsx, ContactPage.jsx (trackEvent calls)
   - client/package.json, client/package-lock.json (@vercel/analytics)

11. feat: add an English and Vietnamese language toggle
   - client/src/i18n/* (en.js, vi.js, translate.js, context.js, LanguageProvider.jsx, i18n.test.jsx)
   - client/src/components/LanguageToggle.jsx, client/src/main.jsx
   - client/src/a11y/vietnamese.a11y.test.jsx
   - translated: NavBar, Footer, CommandPalette, PageSidebar, DarkModeToggle, GameCard, ProjectCard, GithubActivity,
     CaseStudies, HomePage, AboutPage, ProjectsPage, ResumePage, HistoryPage, NotFoundPage, ContactPage,
     BlogPage, BlogPostPage, ProjectDetailPage, lib/formatPostDate.js, lib/contactValidation.js (+ test)

12. test: add Playwright end-to-end tests and Lighthouse CI on pull requests
   - client/e2e/* (serve.mjs, helpers.js, smoke, site, contact, chess, a11y), client/playwright.config.js
   - client/lighthouserc.desktop.json, client/lighthouserc.mobile.json
   - .github/workflows/e2e-lighthouse.yml
   - client/eslint.config.js, client/.gitignore, client/package.json, client/package-lock.json (@playwright/test, @lhci/cli)

13. docs: document contact form, analytics, language toggle and test workflow
   - README.md

Shared files (App.jsx, siteMeta.js, package.json, ProjectCard.jsx, ContactPage.jsx, server/index.js) hold hunks from
several features. Use `git add -p` to split them, or fold them into the first commit that needs them.
