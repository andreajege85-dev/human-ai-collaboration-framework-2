/* Fictional learning scenarios, not factual research or clinical advice.
 * Each initial choice and revised allocation has authored, contextual feedback.
 * No numerical score, best-choice shortcut, LLM, or assessment-rule changes.
 */
(function (root) {
  'use strict';
  const criteria = [
    ['risk', 'Risk', 'What could happen if the output is wrong?'],
    ['complexity', 'Complexity', 'How much interpretation does the work need?'],
    ['verification', 'Verifiability', 'What evidence would let you check the output?'],
    ['judgment', 'Human judgment', 'Where are expertise, ethics, or empathy essential?'],
    ['learning', 'Skill development', 'Will this approach strengthen independent capability?'],
    ['sensitivity', 'Data sensitivity', 'What information needs protection?'],
    ['needs', 'Learner needs', 'Does the work fit the people and context?'],
    ['accountability', 'Professional accountability', 'Who owns the final decision and its impact?']
  ];
  const approaches = {automate:'Automate',augment:'Augment',human:'Human-led'};
  const scenarios = [
    {
      id:'efficiency', title:'The Efficiency Trap', setting:'Learning design · Deadline pressure',
      dilemma:'You are a learning designer with two days to prepare an employee training module. An approved AI tool can generate objectives, activities, and assessment items in minutes. You have a policy outline, but only limited information about the employees who will take the training. Nothing has been approved for release.',
      question:'How will you allocate responsibility for the first draft?',
      choices:{
        automate:'Ask AI to produce the complete first draft from the policy outline; keep a quality-control review before release.',
        augment:'Use AI for draft options while you define objectives, adapt activities, and check alignment.',
        human:'Lead the objectives, activities, and assessment yourself; use AI only for bounded background support.'
      },
      consequences:{
        automate:{title:'A complete draft, an incomplete picture.',text:'You gain a coherent module quickly, including a quiz. Its polished structure makes it tempting to accept the learning assumptions as settled. Your release review now has to check not only accuracy but whether the whole experience fits the employees.',tradeoff:'Speed is useful. A complete draft is not evidence that the learning problem has been understood.'},
        augment:{title:'A useful draft meets your assumptions.',text:'You compare AI-generated activities and remove several weak quiz items. This catches alignment problems early, but both you and the AI are still working from the same limited picture of the learners. You have saved drafting time, not completed a needs analysis.',tradeoff:'Human involvement helps when it challenges assumptions; merely reviewing polished prose is not enough.'},
        human:{title:'You retain control, but time is tight.',text:'You write a focused outline and take ownership of the learning objectives. Less production time remains for testing with employees. Your expertise gives the draft direction, but working manually does not automatically make its assumptions about learners accurate.',tradeoff:'Human-led work protects ownership. It still needs learner evidence, and bounded automation may free time for it.'}
      },
      evidence:'A frontline supervisor reports that most learners work night shifts, use phones on unreliable connections, and already know the policy. Their real difficulty is applying it during handovers. The generated or planned module relies on long desktop activities and recall questions. Learners need short, accessible practice with realistic handover decisions.',
      reconsider:'Which allocation best addresses the new learner evidence? You may keep your original category, but refine its scope.',
      refinements:{
        automate:{label:'Automate a bounded production task',text:'You redesign the learning objectives and practice with employees. Let AI reformat the approved, nonsensitive content into a mobile template, then check every output.',feedback:'This is a defensible use of automation because you have narrowed it to a routine, reversible, checkable production task. It does not authorize automating the learning design. Humans still establish learner needs, validate practice, and approve release.',plan:'Interview a supervisor and learners; design one handover practice; approve the content; automate formatting only; test on a phone before release.'},
        augment:{label:'Augment the redesign with learner evidence',text:'Gather learner input, then ask AI for short practice alternatives. You select, adapt, and test them against the objectives and mobile constraints.',feedback:'AI can expand the options while you direct the redesign with real learner evidence. Check the decision practice and accessibility, not just the wording. Keep the final alignment and release decisions with the designer.',plan:'Use a brief learner interview to define the performance gap; request alternative practice drafts; adapt one; test it with employees and revise.'},
        human:{label:'Keep the learning design human-led',text:'Work with employees to redesign the module and its assessment. Reserve AI for optional proofreading or organizing nonsensitive review notes.',feedback:'Human-led redesign is reasonable while learner needs are uncertain. Protect enough time for a learner trial. You can delegate low-risk production later without surrendering control of the learning design.',plan:'Prioritize one learner-tested handover activity; ask a colleague to review alignment; use optional proofreading only after the learning decisions are settled.'}
      },
      keyCriteria:['complexity','verification','needs','accountability'],
      criterionFeedback:{risk:'A misaligned module can waste time and fail to improve performance; verify learning effectiveness before release.',complexity:'Designing meaningful handover practice requires interpretation of the workplace, not just policy transcription.',verification:'A trial on an actual phone and a learner demonstration provide stronger evidence than a polished draft.',judgment:'You own the objectives, accessibility decisions, and interpretation of learner feedback.',learning:'Realistic practice should develop employees’ decision-making rather than reward recall alone.',sensitivity:'Use approved tools and nonsensitive or fictional handover examples; do not upload identifiable employee records.',needs:'Night shifts, mobile access, unreliable connections, and prior knowledge change the design requirements.',accountability:'A named human designer approves alignment and release even when AI does production work.'},
      reflectionPrompt:'What would you learn from employees before delegating production, and what would you personally verify before release?',
      takeaway:'Automate a well-defined production task when it earns time for human understanding. Do not confuse producing content with solving a learning problem.'
    },
    {
      id:'trust',title:'The Trust Test',setting:'Professional research · Evidence and confidence',
      dilemma:'You need a research summary and a recommendation for a workplace decision. An approved AI tool produces a fluent, credible-looking draft. One citation cannot be located. The recommendation could influence an important organizational decision, so a mistake would matter. All research details in this scenario are fictional.',
      question:'How will you use this draft before recommending a course of action?',
      choices:{
        automate:'Let AI complete the summary and recommendation, with a source spot-check before you use it.',
        augment:'Treat the draft as a research aid. Check its claims and sources yourself before developing the recommendation.',
        human:'Lead the literature review and recommendation yourself, using AI only for bounded organization or explanations.'
      },
      consequences:{
        automate:{title:'The evidence gap travels with the draft.',text:'The tool produces a confident recommendation. Your spot-check confirms one real source, but the missing citation remains unresolved and may support a central claim. The output is still a draft: it is not ready to influence the decision.',tradeoff:'Automation can organize verified material. A spot-check cannot validate an unsupported consequential conclusion.'},
        augment:{title:'You separate fluency from evidence.',text:'You mark the uncertain claim and look for the cited source independently. Other passages remain potentially useful, but you hold the recommendation until you know which claims the evidence actually supports.',tradeoff:'Verification takes time, but it lets you retain useful assistance without treating credibility as proof.'},
        human:{title:'You regain a direct trail to the sources.',text:'You begin reviewing the research yourself and keep ownership of the conclusion. It takes longer. Rejecting every AI-assisted task would also discard safe help with organizing sources you have already verified.',tradeoff:'A human-led review is reasonable for consequential uncertainty; bounded AI support can still be useful.'}
      },
      evidence:'A librarian cannot locate the questionable citation. Two other sources exist, but concern a different population and do not establish the claimed benefit for your setting. The available evidence cannot currently justify the draft’s confident recommendation. Asking the same AI to reassure you would not be independent verification.',
      reconsider:'How will you handle useful material, missing evidence, and the final recommendation?',
      refinements:{
        automate:{label:'Automate organization, not the conclusion',text:'Withhold the recommendation. Ask a qualified reviewer to evaluate the evidence; automate only formatting a list of sources you have independently verified.',feedback:'You have reduced automation to a bounded, checkable task. Humans must still investigate the missing evidence, assess population fit, and decide whether any recommendation is justified. Verify the formatted list too; AI must not fill gaps with invented sources.',plan:'Trace each consequential claim to its source; mark unsupported claims; obtain qualified human review; withhold or qualify the recommendation; automate verified-source formatting only.'},
        augment:{label:'Use AI to support an independent verification process',text:'Investigate sources outside the AI conversation, revise unsupported claims, and ask a qualified human to review the evidence before you rely on a recommendation.',feedback:'This preserves useful support without blind acceptance or blanket rejection. AI can help organize questions or verified notes, but it cannot certify its own claims. The consequential conclusion stays with a qualified human while the evidence is uncertain.',plan:'Build a claim-to-source table; independently locate and read the sources; assess their relevance; remove or qualify unsupported claims; have a qualified human review the final recommendation.'},
        human:{label:'Keep the evidence judgment human-led',text:'Have a qualified researcher or reviewer lead the evidence assessment. Keep uncertain conclusions on hold; use AI only to organize already-verified notes if useful.',feedback:'A human-led approach fits consequential output that cannot yet be verified. Avoid assuming a manual review is automatically sound: document sources, uncertainty, and context. Bounded organization can be delegated once the material is trustworthy.',plan:'Ask a qualified reviewer to investigate the uncertain claims; document population limits; communicate uncertainty; postpone or revise the recommendation on the strength of the evidence.'}
      },
      keyCriteria:['risk','verification','judgment','accountability'],
      criterionFeedback:{risk:'An organizational decision is consequential; do not rely on an unsupported recommendation.',complexity:'Evidence appraisal requires judging relevance, population differences, and uncertainty.',verification:'An unlocatable citation and irrelevant sources are evidence gaps. Use independent sources and qualified human review.',judgment:'A qualified human must decide what the evidence supports and what remains uncertain.',learning:'Trace at least one claim yourself so you can explain the basis of the recommendation independently.',sensitivity:'Use public research or approved protected systems; keep confidential workplace details out of unapproved tools.',needs:'Evidence from another population may not apply to the people affected by this decision.',accountability:'The professional recommending action remains accountable for the evidence trail and for communicating its limits.'},
      reflectionPrompt:'How would you distinguish an AI explanation from independent evidence, and what would you communicate if the evidence remained uncertain?',
      takeaway:'Confidence is a writing style, not a verification method. Keep useful assistance, investigate uncertainty, and reserve consequential conclusions for qualified human review.'
    },
    {
      id:'human',title:'The Human Advantage',setting:'Healthcare learning · Empathy and accountability',
      dilemma:'You are designing a sensitive healthcare training simulation with a clinical education team. An approved AI tool and fictional cases are available. The draft will need qualified clinical review before learners use it. It must teach appropriate judgment and communication, not merely plausible procedural language. This fictional scenario is not clinical guidance.',
      question:'Who should direct the simulation and decide whether it is ready for learning?',
      choices:{
        automate:'Ask AI to draft the complete simulation and scoring criteria, with clinical review planned before release.',
        augment:'Use AI for alternative dialogue drafts while clinical educators direct the decisions, review the context, and approve the simulation.',
        human:'Keep clinical and instructional decisions human-led, with optional AI support for bounded nonsensitive tasks.'
      },
      consequences:{
        automate:{title:'Technical plausibility hides a narrow view.',text:'AI drafts the simulation quickly and proposes a rubric focused on procedural accuracy. The clinical review queue now contains both the scenario and its assumptions about what good care looks like. Human review before release remains essential; the draft cannot authorize clinical or ethical decisions.',tradeoff:'Production speed does not transfer clinical accountability or make empathy an automatic property of the output.'},
        augment:{title:'Your reviewers catch more than wording.',text:'Clinical educators compare dialogue variants and challenge a rigid response. They retain authority over the rubric. A draft that sounds caring can still miss a patient’s context, so the review needs more than surface edits.',tradeoff:'Collaboration helps when humans examine the values and perspectives shaping the simulation.'},
        human:{title:'People own the scenario and its consequences.',text:'The team builds a careful draft grounded in professional experience. This protects authority and context, but the team still needs to check whose perspective is absent. A human-written simulation can carry blind spots too.',tradeoff:'Human-led work requires diverse review and evidence; it is not a reason to refuse safe administrative assistance.'}
      },
      evidence:'A reviewer notices that the fictional patient needs language support and has asked that family members not interpret. The AI-generated dialogue, or an unexamined draft assumption, has a relative answer on the patient’s behalf. The rubric rewards completing the procedure but never checks consent, privacy, dignity, or the patient’s stated preferences.',
      reconsider:'Which responsibilities will you retain with qualified humans, and what bounded work could AI still support?',
      refinements:{
        automate:{label:'Automate only approved, fictional production work',text:'Keep the simulation’s decisions and rubric human-led. After qualified review, automate routine formatting of the approved fictional script, then check that its meaning has not changed.',feedback:'Only the production subtask is automated. The sensitive simulation remains human-led: qualified clinical educators retain consent, ethics, context, and release decisions. Do not put real patient information in an unapproved system. Even approved tools require data minimization and output review.',plan:'Have qualified educators and appropriate perspective reviewers revise the consent and dignity elements; approve the fictional script and rubric; automate formatting only; review the final version before release.'},
        augment:{label:'Augment dialogue under human clinical authority',text:'Ask AI for alternative wording using fictional inputs. Qualified educators review consent, privacy, emotional context, and the rubric, and make every clinical and ethical decision.',feedback:'AI can support expression, but augmentation must not become shared authority over sensitive decisions. Humans retain primary clinical and ethical accountability. Test whether the dialogue respects the patient’s preferences, and verify it against relevant local policies with qualified reviewers.',plan:'Pause use of the draft; have qualified humans revise the objectives and rubric; generate optional fictional dialogue variants; review them for dignity, context, and policy fit; approve only after human review.'},
        human:{label:'Keep the sensitive core human-led',text:'Have qualified clinical educators lead the scenario, empathy review, and assessment criteria. Use AI only for optional general explanations or formatting with fictional, approved inputs.',feedback:'This aligns the sensitive core with human expertise, empathy, and accountability. Include perspectives that can expose blind spots and test the rubric against the intended learning goals. You can still delegate safe production work without delegating clinical decisions.',plan:'Convene qualified educators and relevant perspective reviewers; revise consent, privacy, and dignity elements; test the simulation and rubric; retain named human release approval.'}
      },
      keyCriteria:['risk','judgment','sensitivity','needs','accountability'],
      criterionFeedback:{risk:'Training can influence future care. Treat errors and misleading assessment criteria as high-consequence design risks.',complexity:'Emotion, communication, autonomy, and context interact; procedural plausibility is not enough.',verification:'Qualified clinical and policy review must check the script and rubric before learning use.',judgment:'Consent, empathy, ethics, and clinical decisions require qualified humans with primary authority.',learning:'The simulation should build learners’ own judgment, including noticing context that a plausible script overlooks.',sensitivity:'Use fictional cases, approved tools, and minimal data. Do not upload real patient information into unapproved AI systems.',needs:'The patient’s stated preferences and language needs must shape what learners practice and how they are assessed.',accountability:'Named qualified humans own clinical validity, ethical decisions, and release approval; AI cannot carry that responsibility.'},
      reflectionPrompt:'Which responsibilities would you never delegate in this simulation, and what bounded AI support could you justify?',
      takeaway:'Human expertise includes context, empathy, and accountability. AI may support bounded work while qualified humans retain the sensitive core.'
    }
  ];
  const api = {criteria,approaches,scenarios};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DecisionLabContent = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
