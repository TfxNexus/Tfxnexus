# Status

Current state only. History is in `CHANGELOG.md`. Replace old lines instead of adding to them.

**Updated:** 2027-01-01. **State:** live and working. No task in progress. Next work: [ROADMAP.md](ROADMAP.md).

## Last checks
- 2027-01-01: 121 client tests, 27 server tests and 96 Playwright tests passed. Lint and build passed.
- Lighthouse, desktop, run on the owner's computer: Projects 98 and Resume 99 for speed. Home varied from 64 to 85, below the target of 90, because the 3D scene starts up. Lighthouse draws it without a graphics card, so real visitors get a faster start.
- Not checked: Lighthouse on phones, a real phone, a real contact message.

## Known issues
1. The home page misses the Lighthouse speed target (above).
2. English on purpose in Vietnamese mode: resume PDF, link previews, devlog tags, photo credits, names of games and tools.
3. In a Vietnamese browser, large numbers use a dot for thousands (11.352) but percentages also use a dot (99.12%).
4. The video, cover and screenshots of Wildlands show version 3.1, but the latest release is 2.4.0. The text under the video says so.
5. The devlog post "One seed, one island" is out of date: Wildlands is now one endless world.
