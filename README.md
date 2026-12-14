# Zainab Stanikzy — Portfolio

**Live site: https://zainasuw.github.io/portfolio/**


## Projects on the site

| Project | Links |
|---|---|
| Dungeon Adventure — 3D dungeon adventure in the browser (TypeScript, three.js, Vite), built solo | [Play](https://zainasuw.github.io/dungeon-adventure/) · [Code](https://github.com/zainasuw/dungeon-adventure) |
| Scrawdle — drawing party game for a TV and phones (JavaScript, HTML & CSS, Supabase), built solo | [Play](https://scrawdle-two.vercel.app) · [Code](https://github.com/zainasuw/scrawdle) |
| UXAudit — AI design review for any public web page (TypeScript, Node.js, Playwright, Gemini API) | [Live site](https://cvdvnu-uxaudit.hf.space) · [Code](https://github.com/zainasuw/uxaudit) |
| HuskyHub — "where can I study right now?" for UW Seattle and Tacoma students (React Native, Expo, TypeScript, Node.js) | [Live site](https://huskyhub.app) · [Moonshot reflections](https://zainasuw.github.io/portfolio/#moonshot) |
| It's a Feature, Not a Bug — game jam dating sim, team of three (JavaScript, HTML Canvas) | [Play](https://la-petite-baleine.github.io/TriCampusJam2026/) · [Code](https://github.com/zainasuw/TriCampusJam2026) |

The TCSS 490 artifacts load from `cards.js`; adding the next one is a one-entry edit there.

## [TCSS 490 extra credit](https://zainasuw.github.io/portfolio/#extra-credit)

Each project has two destinations. The public demo uses the original project and the private GitHub link opens its course submission. The six links and previews live in `index.html`. Existing numbered reflections still live in `cards.js`.

| Project | Public demo | Original revision | Invited reviewers |
|---|---|---|---|
| Cascade | [Captioned video](demos/cascade/) | `f851924` · academic demonstration | [Submission](https://github.com/zainasuw/cascade-tcss490) |
| QueryScope | [Plan viewer](demos/queryscope/) | `e74cfed` | [Submission](https://github.com/zainasuw/queryscope-tcss490) |
| QueuePilot | [Queue simulator](demos/queuepilot/) | `b17b3f3` | [Submission](https://github.com/zainasuw/queuepilot-tcss490) |
| GardenWorld | [Garden planner](demos/gardenworld/) | `8a9b197` · crop sunlight | [Submission](https://github.com/zainasuw/gardenworld-tcss490) |
| Totro | [Mobile web demo](demos/totro.html) | `5371aee` · saved catalog | [Submission](https://github.com/zainasuw/totro-tcss490) |
| PackPlay | [3D playground](demos/packplay/) | `69b4c58` · desktop playground | [Submission](https://github.com/zainasuw/packplay-tcss490) |

These are static snapshots. To refresh a demo, build its original web target with a relative Vite base, omit source maps and replace the corresponding folder in `demos/`. Totro uses Expo web export with `experiments.baseUrl` set to `/portfolio/demos/totro` and no backend credentials. Keep the outer `totro.html` page so refreshing the demo works on GitHub Pages.

## Built with

HTML, CSS and JavaScript, hosted on GitHub Pages. No build step.

- Fonts: Bricolage Grotesque and Hanken Grotesk, self-hosted (SIL Open Font Licence, in `fonts/`).
- The Warrior and the Thief: KayKit by Kay Lousberg (CC0), rendered with three.js from the game's own models (a still, a 21-frame turn and the game's Cheer animation).
- Every screenshot is a real capture of the project; each image's source is recorded in the `.json` file beside it.
- The design system is written down in `DESIGN.md`.
