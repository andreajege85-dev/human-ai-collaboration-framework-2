# The Decision Lab — review build

Status: **implemented, tested, and approved for publication**. Approval received December 3, 2026. This document records the pre-publication review checks. The live deployment status is recorded in GitHub Actions.

The assessment section is now titled **The Collaboration Compass**, as approved in review. Its navigation label, question-screen eyebrow, browser title, and associated Decision Lab links use the new name. The underlying questions, rules, and project identity are unchanged. This title update is included in the approved release and ZIP backup.

## Instructional sequence correction

The redundant overview-card messages **Ready to explore** and **Available after the preceding scenario** have been removed. The existing Begin/Resume controls, completed-reflection indicators, revisit links, and sequential progression remain intact. This wording cleanup is included in the approved release.

The main navigation is now visible on Home as well as the other screens, in the exact order **Home → The Collaboration Compass → The Decision Lab**. Home's primary CTA is **Explore The Collaboration Compass**. The premature Home lab promotion has been removed.

The **From Week 6 to Framework 2.0** section is preserved verbatim, including the original Week 6 link and new-tab behavior, and is now rendered as supporting content inside the Compass results. It appears after the existing reflection and before the final **Enter The Decision Lab** transition. The Lab remains the last learning activity. Revisit links remain available; no new gate or decision criterion was added.

The correction modifies `index.html`, `script.js`, `decision-lab.css`, the lab-test entry selector, test commands, and documentation; it adds `tests/sequence.cjs`. Framework criteria (`decision-rules.js`), scenario content (`lab-data.js`), branching behavior (`decision-lab.js`), the approved hero stylesheet, and the original design-system stylesheet are unchanged by this correction.

The new sequence test checks all six Compass questions, exact navigation order, the Home CTA, historical content and link placement, the final transition, browser back/forward, and retained independent progress. All existing suites pass. Real-browser checks completed the entire six-question Compass and all three Lab scenarios/reflections through the final commitment on both desktop (1440×1000) and mobile (390×844). The 320px Home CTA and navigation wrap without horizontal overflow. The browser error log was empty. No live GitHub files or Pages settings were changed.

## Source identification

Existing local source directory: `outputs/human-ai-framework` in this task workspace. This is the same directory used for the prior GitHub upload; it was not a local Git checkout. A temporary **bare**, read-only clone of `https://github.com/andreajege85-dev/human-ai-collaboration-framework-2.git` verified its relationship to the published project without creating another website.

Before changes, Git blob hashes matched for `index.html`, `styles.css`, `landing.css`, `script.js`, `decision-rules.js`, `approved-wisps.png`, `tests/app.cjs`, and `tests/rules.cjs` against `main` commit `e7e165e38b4aacba0bf092e513ca9a5e102587d8`. The implementation is buildless HTML, CSS, and classic deferred JavaScript; it does not use Twine or a framework runtime.

## Learning sequence and branching

The intended entry point is **Enter The Decision Lab** at the end of The Collaboration Compass. The final navigation link also allows direct revisits. `#lab` is the overview; scenario routes use `#lab/1/choice` through `#lab/3/reflection`; `#lab/summary` is the final summary.

Each scenario has six stages: Decide, Consequence, New evidence, Criteria, Feedback, Reflect. Learners initially select Automate, Augment, or Human-led. Each branch has a distinct consequence and trade-off, followed by new evidence and a refined allocation. Feedback addresses both the original category and the revised scope, selected criteria, and important considerations not selected. The final summary retains the three decisions and reflections and asks for a practical personal commitment.

The scenarios teach learner alignment under deadline pressure; independent verification of credible-looking research; and human expertise, empathy, privacy, and clinical accountability. All are explicitly fictional. No actual studies, patient cases, or clinical instructions are invented or relied upon.

Automation is not universally marked wrong: routine formatting of human-approved, nonsensitive material can be a defensible bounded allocation. Human-led work is not universally marked wrong either; reviewers must still examine its assumptions. Sensitive clinical or consequential evidence judgments remain human-led even when an AI-supported production or wording subtask is selected. There is no score, grading model, or preference for choosing Augment.

## Files

New: `lab-data.js`, `decision-lab.js`, `decision-lab.css`, `tests/lab.cjs`, `preview.cjs`, this review document, and the Decision Lab ZIP backup.

Modified: `index.html` (assets, navigation, entry point, lab container); `script.js` (lab screen integration, results entry point, current-navigation state, skip-link correction); `package.json` (preview and lab-test commands); `README.md` and `QA.md` (review, privacy, and test documentation).

Preserved without content changes: `decision-rules.js`, `styles.css`, `landing.css`, `approved-wisps.png`, the original framework tests, all pre-existing content, and the original artwork notes. The only existing accessibility behavior repaired was the skip-to-content anchor: it now focuses the current main content rather than accidentally routing back to the landing screen.

No original Week 6 repository, portfolio repository, or Unreal Engine project was modified.

## Test results

**Framework regression:** all 729 six-question answer combinations and all 6,561 reflection combinations pass. Existing DOM integration tests for assessment navigation, answer retention, safeguards, results, reflection, restart, copy fallbacks, and print hooks pass.

The full existing application integration suite was also executed with the new lab scripts loaded, in addition to its unchanged standalone run; both passed. The packaged preview server was started and checked over loopback: all nine runtime assets returned successfully with correct MIME types, HEAD requests worked, missing files returned 404, and write requests were rejected.

**Lab branching:** all 27 initial/revised choice pairs (3 initial × 3 revised × 3 scenarios) pass through consequences, evidence, criteria, feedback, scenario reflection, and completion. The tests cover nine complete three-scenario journeys, all three categories, and both selected-criterion and missed-criterion feedback. These are path-coverage counts, not learner scores.

**Lab resilience:** tab-storage restoration, invalid and missing state, blocked-storage memory fallback, deep-link prerequisites, navigation away and back, independent assessment/lab state, confirmation/cancellation of restart, preserving reflection drafts after a changed decision, escaped reflection text, unique IDs, labeled controls, skip-link focus, and absence of response-transmission calls pass in jsdom.

**Browser checks:** completed all three scenarios and the final commitment using native radio/checkbox keyboard selection and real text fields. Tested the bounded-automation, human-led verification, and clinically accountable augmentation branches. Reloaded a partially completed criteria screen and confirmed both selected factors survived. Verified restart cancellation with Escape, focus return, and confirmed restart. Browser error log was empty.

**Responsive checks:** visually inspected the scenario on a 1440×1000 desktop viewport and the criteria screen at 390×844. Checked the final summary at 320×780; no horizontal overflow was found. Temporary viewport overrides were reset afterward. The original hero styling and illustration are unchanged.

## Preview and package

The deployable project is the existing `outputs/human-ai-framework` folder. Open its `index.html` and choose The Decision Lab, or run `npm run preview` in that directory and visit the printed local `/#lab` address. The optional server needs Node but no npm installation. The deployed website itself needs neither Node nor a build step.

The backup `outputs/human-ai-framework-2.0-decision-lab.zip` contains the complete project, tests, artwork, and documentation, with no dependency folders or Git credentials. It is distinct from the earlier Framework 2.0 ZIP, which remains as a pre-lab backup.

## Remaining limits

No known blocking functional issues remain. This is local verification, not verification of a newly published version. Cross-browser/screen-reader certification, 200% zoom coverage, and native print pagination remain manual checks. The private reflections are not evaluated for factual correctness; feedback is authored around the selected scenario decisions and criteria. Lab progress uses browser session storage, not an account or learning-management-system record; browser session restoration may retain it, and explicit Restart clears it.

Publication was approved on December 3, 2026. Update the **existing Framework 2.0** repository, retain its Pages branch/root configuration, and verify the deployed `/#lab` flow. Do not change the original Week 6 repository.
