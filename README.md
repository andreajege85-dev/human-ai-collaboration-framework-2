# Human–AI Collaboration Framework 2.0

A complete static application built with semantic HTML, responsive CSS, and plain JavaScript. There are no runtime dependencies, external fonts, API calls, accounts, tracking, databases, or build steps. Development tests optionally use jsdom.

Open `index.html` in a browser. Explore the Framework begins a six-question assessment. Answer each question to continue, use Back to revise earlier answers, and receive an explained recommendation with a division of responsibilities, checkpoints, and a collaboration plan. Reflect on the actual outcome to reconsider AI's role. Copy or print your summary, revise answers, or start over.

Responses exist only in this tab's memory. Reloading clears them; navigating home or backward within the app retains them. Start over clears assessment and reflection answers and the generated results. Changing an assessment answer clears the old reflection. Printing and copying occur only when you select those actions. No response is sent to a server. The original Week 6 link opens a separate public website in a new tab without passing answers.

## Publish to GitHub Pages

1. Create a **new** GitHub repository for Framework 2.0, separate from the original Twine or portfolio repositories.
2. Upload `index.html`, `styles.css`, `landing.css`, `script.js`, `decision-rules.js`, `approved-wisps.png`, and `.nojekyll` to its root. The README and tests are optional for hosting.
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
- `tests/rules.cjs`, `tests/app.cjs`: exhaustive rule checks and DOM integration checks.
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
