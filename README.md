# Human–AI Collaboration Framework 2.0

A complete static application built with semantic HTML, responsive CSS, and plain JavaScript. There are no runtime dependencies, external fonts, API calls, accounts, tracking, databases, or build steps. Development tests optionally use jsdom.

Open `index.html` in a browser. Explore the Framework begins a six-question assessment. Answer each question to continue, use Back to revise earlier answers, and receive an explained recommendation with a division of responsibilities, checkpoints, and a collaboration plan. Reflect on the actual outcome to reconsider AI's role. Copy or print your summary, revise answers, or start over.

Responses exist only in this tab's memory. Reloading clears them; navigating home or backward within the app retains them. Start over clears assessment and reflection answers and the generated results. Changing an assessment answer clears the old reflection. Printing and copying occur only when you select those actions. No response is sent to a server. The original Week 6 link opens a separate public website in a new tab without passing answers.

## The Decision Lab

The six-question assessment section is titled **The Collaboration Compass**, with the same name used in learning navigation and links from The Decision Lab. The overall project remains Human–AI Collaboration Framework 2.0.

The Decision Lab extends the existing website with three fictional professional scenarios: **The Efficiency Trap**, **The Trust Test**, and **The Human Advantage**. Each has an initial allocation of work, a distinct consequence, new evidence, reconsideration, criteria-based feedback, and a reflection. A final summary connects the learner's decisions to a personal collaboration commitment. There are no scores and no automatic reward for choosing Augment.

Follow the learning sequence **Home → The Collaboration Compass → The Decision Lab**. Home introduces the purpose and value of human–AI collaboration; its primary **Explore The Collaboration Compass** button opens the six-question Compass. At the end of the Compass results, the preserved **From Week 6 to Framework 2.0** comparison and original framework link provide historical context, followed by a polished **Enter The Decision Lab** transition. There is no Decision Lab promotional section or historical comparison on Home.

The main navigation is visible on every screen in that exact order, including Home. It supports direct revisits without discarding answers. The Decision Lab is the final learning activity; its direct local route remains `index.html#lab`. The original hero, artwork, framework decision engine, results, privacy safeguards, reflection, print, and copy controls are preserved.

Framework assessment answers still use memory only, as described above. Lab answers and reflections use **session storage in the current browser tab** so they survive ordinary navigation and reloads; none are transmitted. Browser session restoration can retain tab data. **Restart lab → Clear lab progress** explicitly clears the lab's saved data without clearing framework answers. If session storage is unavailable, the lab falls back to memory and explains that reload recovery is unavailable. Use fictional reflection details only.

The local project was matched against public repository commit `e7e165e38b4aacba0bf092e513ca9a5e102587d8` before editing. The lab is integrated into that source directory, not a duplicate website. See `DECISION-LAB-REVIEW.md` for verification and changed files.

**Publication approved by the project owner on December 3, 2026.** This release includes The Collaboration Compass, The Decision Lab, the corrected learning sequence, and the simplified scenario cards. GitHub Pages deployment status is available in the repository’s Actions tab.

## Preview locally

Open `index.html` in a browser, select **Explore The Collaboration Compass**, and follow the transition into The Decision Lab after the Compass results. For a direct lab review you can also use the last navigation link or open `index.html#lab`. For a consistent local origin and tab-storage behavior, use the included preview server from this project directory:

```sh
npm run preview
```

No installation is needed for the preview server. It uses Node's built-in modules and prints `http://127.0.0.1:4173/#lab`. Stop it with Ctrl+C. If port 4173 is already in use, stop the other preview or set the `PORT` environment variable to another port first. Node/npm are not needed on GitHub Pages or to open the application directly.

## Publish to GitHub Pages

1. Use the existing **human-ai-collaboration-framework-2** repository under `andreajege85-dev`. Keep the original Twine and portfolio repositories unchanged; this enhancement does not need a duplicate site.
2. To publish an approved revision, upload `index.html`, `styles.css`, `landing.css`, `decision-lab.css`, `script.js`, `decision-rules.js`, `lab-data.js`, `decision-lab.js`, `approved-wisps.png`, and `.nojekyll` to the existing Framework 2.0 repository root. Keep the original Week 6 and Unreal Engine projects separate. The README, preview server, and tests are optional for hosting.
3. In the repository's **Settings → Pages**, select **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. Wait for GitHub's Pages deployment to finish and visit its supplied URL. No build command, installation, environment variables, or keys are needed.

All application asset paths are relative. Hash-based navigation works under GitHub Pages repository subpaths without rewrite rules or a custom 404 page. Opening a results link in a fresh tab redirects to the assessment because no answers are stored. Clipboard behavior depends on browser support and permissions; a selectable manual-copy summary is always available if automatic copying fails.

## Files

- `index.html`: approved landing structure, application screen containers, and evolution section.
- `styles.css`: landing styling, responsive assessment/results layouts, focus states, and print stylesheet.
- `landing.css`: scoped implementation of the final approved landing reference, including unframed artwork placement and mobile layouts. The header remains on the assessment/results screens; the landing starts with the framework label as shown in the reference.
- `approved-wisps.png`: transparent, text-free raster artwork extracted/reconstructed from the supplied final reference with the built-in ImageGen tool. No screenshot interface is embedded. `ASSET-NOTES.md` records provenance, prompt, and limitations.
- `ribbons.svg`: unused artwork from the earlier design; it is not loaded by the application and is not needed for deployment.
- `decision-rules.js`: questions, transparent recommendation rules, safeguards, and reflection logic; independently testable in Node.
- `script.js`: navigation, in-memory answers, rendering, focus management, reflection, copying, and printing.
- `lab-data.js`: authored fictional scenarios, contextual consequences, revised allocations, criteria feedback, and takeaways.
- `decision-lab.js`: lab state, routing guards, rendering, draft recovery, reflection, and scoped restart.
- `decision-lab.css`: lab layouts and learning navigation, reusing the existing design system.
- `preview.cjs`: optional local HTTP preview using only Node's built-in modules.
- `tests/rules.cjs`, `tests/app.cjs`: exhaustive rule checks and DOM integration checks.
- `tests/lab.cjs`: all 27 initial/revised scenario paths, criterion feedback, reflections, summaries, progress recovery, storage fallback, navigation, and restart.
- `tests/sequence.cjs`: the Home → Compass → Lab progression, exact navigation order, history placement and original link, final transition, browser history, and retained progress.
- `package.json`: optional development test commands; never needed to run or publish the site.
- `QA.md`: verification results and remaining manual browser checks.

## Rules and limitations

No numerical score is used. High risk, essential human judgment, or unreliable verification defaults to Human-Led with AI Support. Sensitive or potentially sensitive information with moderate risk also defaults to human-led work. Other sensitive tasks may be augmented only with approved tools and data-protection safeguards. Automation requires low risk, routine work, easy verification, minimal human judgment, no learning priority, and nonsensitive data simultaneously. All other adequately verifiable cases receive augmentation.

Reflection can reduce AI responsibility, never automatically increase it. Unreliable output switches the follow-up to human-led work. Significant correction or weakened independent understanding reduces an automation recommendation to augmentation. The initial recommendation stays visible for comparison; revising the assessment produces a new one.

These are conservative design choices for a reflective guide, not a guarantee that a particular AI tool or task is suitable. Local policies and qualified human review still apply.

## Repeat the tests

With a Node.js version compatible with jsdom 31 (22.22.2+, 24.15.0+, or 26+ in those supported release lines):

```sh
npm install --ignore-scripts
npm test
```

The rule tests alone need no installation: `node tests/rules.cjs`. Tests do not call an LLM or transmit assessment responses. The revised landing has also been browser-checked at desktop, tablet, and mobile sizes, with assessment, results, copying, reflection, and radio-key navigation exercised. Print pagination and broader assistive-technology coverage still need manual verification; see `QA.md`.

This new project is independent of the original Twine framework and existing portfolio repositories.
