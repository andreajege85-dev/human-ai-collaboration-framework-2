/* Deterministic decision rules. No scoring, network calls, or personal data.
 * Priority: safety / judgment / verifiability, then privacy, then efficiency.
 * Any unreliable verification is conservatively human-led, even at low risk.
 * Sensitive data alone permits augmentation ONLY in approved tools with
 * protection; combined with moderate risk it requires a human-led approach.
 * Automation is reachable only when ALL six least-restrictive conditions hold.
 * CommonJS export supports direct Node tests; the browser uses FrameworkRules.
 */
(function (root) {
  'use strict';
  const questions = [
    { id: 'risk', name: 'Risk', text: 'What could happen if AI produces an incorrect or inappropriate result?', help: 'Consider the consequences for everyone affected, not just how likely a mistake seems.', options: [
      ['low', 'Low risk', 'Mistakes are easily corrected with minimal consequences.'],
      ['moderate', 'Moderate risk', 'Mistakes could affect quality, learning, or important decisions.'],
      ['high', 'High risk', "Mistakes could affect safety, privacy, ethics, or people's well-being."] ] },
    { id: 'complexity', name: 'Complexity', text: 'How much interpretation or problem-solving does this task require?', help: 'Think about the work itself and how much context or expertise it needs.', options: [
      ['routine', 'Routine', 'The task follows clear, repeatable steps.'],
      ['moderate', 'Moderately complex', 'Some interpretation or adaptation is necessary.'],
      ['high', 'Highly complex', 'The task involves ambiguity, multiple considerations, or substantial expertise.'] ] },
    { id: 'verification', name: 'Verifiability', text: 'How confidently can you verify the AI-generated result?', help: 'Fluent or convincing output still needs evidence. Choose based on your ability to check it.', options: [
      ['easy', 'Easily', 'I have reliable sources, expertise, or clear criteria.'],
      ['effort', 'With effort', 'Verification is possible but requires additional work.'],
      ['unreliable', 'Not reliably', 'I lack sufficient evidence or expertise to validate the result.'] ] },
    { id: 'judgment', name: 'Human Judgment', text: 'How important are human expertise, ethics, empathy, or personal judgment?', help: 'Consider who should have authority over the outcome and its impact.', options: [
      ['essential', 'Essential', 'Human judgment must guide the task and final decision.'],
      ['important', 'Important', 'AI can contribute, but meaningful human oversight is necessary.'],
      ['minimal', 'Minimal', 'The task requires little subjective or ethical judgment.'] ] },
    { id: 'learning', name: 'Skill Development', text: 'Is developing or maintaining your own ability part of the goal?', help: 'Choose the level of involvement that will help you maintain independent capability.', options: [
      ['yes', 'Yes', 'I am actively learning or practicing this skill.'],
      ['somewhat', 'Somewhat', 'I want support while remaining involved.'],
      ['no', 'No', 'Skill development is not a primary objective.'] ] },
    { id: 'sensitivity', name: 'Data Sensitivity', text: 'Will this task involve confidential, personal, or otherwise sensitive information?', help: 'Consider source material, prompts, uploads, and information that an output might reveal.', options: [
      ['yes', 'Yes', 'Sensitive information is involved.'],
      ['possibly', 'Possibly', 'Some information may require protection.'],
      ['no', 'No', 'Only public, fictional, or nonsensitive information is involved.'] ] }
  ];
  const privacy = 'Do not enter sensitive information into unapproved AI systems. Use approved tools, minimize data, and use fictional or appropriately de-identified examples where suitable. Confirm that de-identification adequately protects the people involved.';
  function validate(a) {
    for (const q of questions) if (!q.options.some(o => o[0] === a[q.id])) throw new Error('Complete a valid answer for ' + q.name + '.');
  }
  function recommend(a) {
    validate(a);
    const sensitive = a.sensitivity !== 'no';
    const learning = a.learning !== 'no';
    const human = a.risk === 'high' || a.judgment === 'essential' || a.verification === 'unreliable' || (sensitive && a.risk === 'moderate');
    const automate = !human && a.risk === 'low' && a.complexity === 'routine' && a.verification === 'easy' && a.judgment === 'minimal' && a.learning === 'no' && !sensitive;
    const category = human ? 'human' : automate ? 'automate' : 'augment';
    const titles = { human: 'Human-Led with AI Support', automate: 'Automate with Oversight', augment: 'Augment with AI' };
    const reasons = [];
    if (a.risk === 'high') reasons.push('High risk makes human authority and strong safeguards the default.');
    else if (a.risk === 'moderate') reasons.push('Moderate consequences require human review before the output is used.');
    else reasons.push('Low risk makes bounded AI assistance feasible, with quality control.');
    if (a.judgment === 'essential') reasons.push('Essential human judgment reserves the final decision for qualified humans.');
    else if (a.judgment === 'important') reasons.push('Important human judgment requires meaningful review and adaptation.');
    if (a.verification === 'unreliable') reasons.push('You cannot reliably verify the result, so AI should not own the outcome. Obtain qualified human review before relying on consequential output.');
    else if (a.verification === 'effort') reasons.push('Verification takes effort; plan time and reliable evidence for it before relying on the output.');
    if (a.complexity === 'high') reasons.push('High complexity requires a human to interpret context, assumptions, and trade-offs.');
    else if (a.complexity === 'moderate') reasons.push('Some interpretation is necessary, so you should adapt AI contributions to the context.');
    if (learning) reasons.push(a.learning === 'yes' ? 'Skill development is a primary goal: preserve practice and use AI for scaffolding, explanations, and feedback.' : 'Remaining involved matters: draft your own approach and use AI for targeted feedback.');
    if (sensitive) reasons.push(a.risk === 'moderate' ? 'Sensitive or potentially sensitive data combined with consequential work calls for stronger, human-led safeguards.' : 'Sensitive or potentially sensitive data limits AI work to approved tools and protected inputs.');
    if (automate) reasons.push('The task is routine, easy to verify, requires minimal subjective judgment, has no learning priority, and uses only nonsensitive information. All automation conditions are met.');
    const ai = learning
      ? ['Offer hints, explanations, and guiding questions after your own attempt.', 'Provide feedback on your reasoning and suggest practice examples, rather than produce the final answer.']
      : category === 'human'
        ? ['Brainstorm possibilities or explain general concepts in bounded, low-stakes tasks.', 'Organize nonsensitive background material for a qualified human to check; do not delegate consequential conclusions.']
        : category === 'automate'
          ? ['Perform most of the routine task within clear instructions and acceptance criteria.', 'Prepare an output for your quality-control review and flag ambiguous cases for you.']
          : ['Suggest drafts, alternatives, or structured summaries for you to evaluate.', 'Assist with bounded portions of the work while you interpret and adapt the contribution.'];
    if (sensitive) ai.push('Work only in approved systems after data-protection requirements are met; otherwise use fictional or appropriately de-identified examples.');
    const retain = [category === 'human' ? 'Qualified humans retain primary authority, context, and all final decisions.' : category === 'automate' ? 'Retain basic quality-control responsibility and approve the result before using it.' : 'Set the direction, review and adapt the work, and take responsibility for final decisions.'];
    if (learning) retain.push('Do your own reasoning and practice; explain the result in your own words before accepting it.');
    if (a.complexity !== 'routine') retain.push('Interpret ambiguous details, test assumptions, and resolve context-dependent trade-offs.');
    if (sensitive) retain.push('Choose approved tools, determine what data may be shared, and check inputs and outputs for disclosure.');
    const checkpoints = [a.verification === 'unreliable' ? 'Do not rely on unverified output. Obtain qualified human review and reliable evidence before using consequential results.' : a.verification === 'effort' ? 'Reserve time to verify claims, calculations, and source accuracy against independent evidence before use.' : 'Check the output against your reliable sources, expertise, or clear acceptance criteria before use.'];
    if (a.risk !== 'low') checkpoints.push('Review potential harms, bias, and affected people before acting; use a qualified reviewer when the consequences demand expertise.');
    if (sensitive) checkpoints.push(privacy);
    else checkpoints.push('Keep inputs nonsensitive; reassess if the information or task context changes.');
    if (a.judgment === 'essential') checkpoints.push('A qualified human must resolve ethical, empathetic, or expert judgments and authorize the final decision.');
    const plan = [sensitive ? 'Confirm tool approval and data protection first. Minimize inputs; if protections cannot be met, keep the work human-led without sharing sensitive data with AI.' : 'Define a bounded task and acceptance criteria using only nonsensitive inputs.',
      learning ? 'Make your own attempt, then ask AI for hints, explanations, questions, or feedback.' : category === 'human' ? 'Complete the core reasoning yourself or with a qualified human; ask AI only for bounded background support.' : category === 'automate' ? 'Let AI carry out the defined routine task and flag exceptions for your review.' : 'Ask AI to support one portion of the task, then adapt its contribution using your own judgment.',
      checkpoints[0], 'Use the reflection below after the work. Reassess when evidence, risk, data, or learning needs change.'];
    return { category, title: titles[category], summary: category === 'human' ? 'Keep people in charge of the core work. AI can offer bounded support where it is appropriate and safe.' : category === 'automate' ? 'AI may perform most of this task. You retain responsibility for basic quality control and approval.' : 'Share the work deliberately. AI can contribute while you review, adapt, and remain accountable.', reasons, ai, retain, checkpoints, plan };
  }
  function reflect(a, r) {
    const original = recommend(a);
    if (!['accurate','correction','unreliable'].includes(r.performance) || !['yes','somewhat','no'].includes(r.understanding)) throw new Error('Complete both reflection questions.');
    let category = original.category;
    const guidance = [];
    if (r.performance === 'unreliable') { category = 'human'; guidance.push('Switch to a human-led approach. Do not rely on the unreliable output; obtain qualified review for consequential work and improve independent verification before trying again.'); }
    else if (r.performance === 'correction') { if (category === 'automate') category = 'augment'; guidance.push('Reduce AI’s responsibility and review each contribution. Identify the errors, improve the task boundaries, and verify corrections before use.'); }
    else guidance.push('Retain the current safeguards and verify future outputs. One successful interaction does not justify increasing AI autonomy.');
    if (r.understanding === 'no') { if (category === 'automate') category = 'augment'; guidance.push('Reduce direct answer generation. Make your own attempt first, then use AI for explanations, questions, or feedback and explain the outcome independently.'); }
    else if (r.understanding === 'somewhat') { if (category === 'automate') category = 'augment'; guidance.push('Stay actively involved. Seek targeted explanations or qualified human support, and check that you can explain the reasoning yourself.'); }
    else guidance.push('Continue independent reasoning and practice; use feedback to strengthen your understanding.');
    if (a.sensitivity !== 'no') guidance.push(privacy);
    return { category, title: {human:'Human-Led with AI Support',augment:'Augment with AI',automate:'Automate with Oversight'}[category], guidance };
  }
  const api = { questions, privacy, recommend, reflect };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FrameworkRules = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
