/* In-page branching module. Session storage is confined to this browser tab.
 * The existing FrameworkRules engine is neither called nor modified here:
 * scenario feedback is contextual instruction, not a scored assessment.
 */
(() => {
  'use strict';
  const content = window.DecisionLabContent;
  const lab = document.getElementById('decision-lab');
  const key = 'framework2.decisionLab.v1';
  const stages = ['choice','consequence','reconsider','criteria','feedback','reflection'];
  const stageLabels = ['Decide','Consequence','New evidence','Criteria','Feedback','Reflect'];
  const modes = Object.keys(content.approaches);
  const criterionIds = content.criteria.map(c => c[0]);
  const blankScenario = () => ({initial:null,refined:null,criteria:[],reflection:'',feedbackSeen:false,completed:false});
  const fresh = () => ({version:1,scenarios:content.scenarios.map(blankScenario),finalReflection:'',finalDone:false,lastRoute:'#lab/1/choice'});
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const list = items => `<ul>${items.map(t => `<li>${escape(t)}</li>`).join('')}</ul>`;
  let persistent = true;
  let state = fresh();
  let restartOpen = false;
  // Treat tab storage as untrusted: validate enums, lengths, and prerequisites.
  try {
    const stored = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (stored && stored.version === 1 && Array.isArray(stored.scenarios)) {
      state.scenarios = content.scenarios.map((_, i) => {
        const s = stored.scenarios[i] || {};
        const clean = {initial:modes.includes(s.initial) ? s.initial : null,refined:modes.includes(s.refined) ? s.refined : null,
          criteria:Array.isArray(s.criteria) ? [...new Set(s.criteria.filter(c => criterionIds.includes(c)))] : [],
          reflection:typeof s.reflection === 'string' ? s.reflection.slice(0,4000) : '',feedbackSeen:s.feedbackSeen === true,completed:false};
        clean.completed = !!(s.completed === true && clean.initial && clean.refined && clean.criteria.length && clean.feedbackSeen && clean.reflection.trim());
        return clean;
      });
      state.finalReflection = typeof stored.finalReflection === 'string' ? stored.finalReflection.slice(0,4000) : '';
      state.finalDone = stored.finalDone === true && state.scenarios.every(s => s.completed) && !!state.finalReflection.trim();
      if (/^#lab\/(?:[1-3]\/(?:choice|consequence|reconsider|criteria|feedback|reflection)|summary)$/.test(stored.lastRoute || '')) state.lastRoute = stored.lastRoute;
    }
  } catch (_) { persistent = false; }
  function save() {
    try { sessionStorage.setItem(key,JSON.stringify(state)); }
    catch (_) { persistent = false; }
    const note = document.getElementById('lab-save-note');
    if (note) note.textContent = persistenceText();
  }
  function persistenceText() {
    return persistent ? 'Progress and reflections stay in this tab’s session storage, including on reload. Nothing is sent to a server. Restart clears lab progress; closing the tab normally ends the session.' : 'Tab storage is unavailable. Progress stays in memory during navigation on this page, but cannot be recovered after reload. Nothing is sent to a server.';
  }
  function hasProgress() { return state.scenarios.some(s => s.initial || s.reflection); }
  function navigate(hash) { if (location.hash === hash) render(hash,true); else location.hash = hash; }
  function focus(id) { document.getElementById(id)?.focus({preventScroll:true}); window.scrollTo(0,0); }
  function scenarioRoute(i,step) { return `#lab/${i+1}/${step}`; }
  function maxStage(s) {
    if (!s.initial) return 0;
    if (!s.refined) return 2;
    if (!s.criteria.length) return 3;
    return s.feedbackSeen ? 5 : 4;
  }
  function route(hash) {
    if (hash === '#lab/summary') {
      const missing = state.scenarios.findIndex(s => !s.completed);
      return missing === -1 ? {summary:true,hash} : {i:missing,step:stages[maxStage(state.scenarios[missing])],hash:scenarioRoute(missing,stages[maxStage(state.scenarios[missing])])};
    }
    const match = /^#lab\/([1-3])\/(choice|consequence|reconsider|criteria|feedback|reflection)$/.exec(hash);
    if (!match) return {intro:true,hash:'#lab'};
    let i = Number(match[1])-1;
    const earlierMissing = state.scenarios.findIndex((s,n) => n < i && !s.completed);
    if (earlierMissing !== -1) i = earlierMissing;
    const step = stages[Math.min(stages.indexOf(match[2]),maxStage(state.scenarios[i]))];
    return {i,step,hash:scenarioRoute(i,step)};
  }
  function top() {
    return `<div class="screen-top lab-top"><a class="text-link" href="#lab">Lab overview</a><button class="quiet-button" type="button" id="lab-restart">Restart lab</button></div>
      <div id="lab-restart-panel" class="notice lab-restart-panel" ${restartOpen ? '' : 'hidden'}><h2 id="lab-restart-title" tabindex="-1">Restart the lab?</h2><p>This clears all three scenarios and lab reflections from this tab. Your framework assessment answers are unaffected.</p><div class="lab-actions"><button class="button" type="button" id="lab-confirm-restart">Clear lab progress</button><button class="button button-secondary" type="button" id="lab-cancel-restart">Keep my progress</button></div></div>`;
  }
  function privacyNote() { return `<p class="local-note" id="lab-save-note">${persistenceText()}</p><p class="lab-private-note">Use fictional examples only. Do not enter confidential, patient, employee, or other personal information in your reflections. This lab does not call an AI service.</p>`; }
  function invalidate(s) { s.completed = false; s.feedbackSeen = false; state.finalDone = false; save(); }
  function bindTop() {
    document.getElementById('lab-restart').addEventListener('click', () => {
      restartOpen = true; document.getElementById('lab-restart-panel').hidden = false; document.getElementById('lab-restart-title').focus();
    });
    document.getElementById('lab-cancel-restart').addEventListener('click', () => {
      restartOpen = false; document.getElementById('lab-restart-panel').hidden = true; document.getElementById('lab-restart').focus();
    });
    document.getElementById('lab-confirm-restart').addEventListener('click', () => {
      state = fresh(); restartOpen = false;
      try { sessionStorage.removeItem(key); } catch (_) { persistent = false; }
      lab.replaceChildren(); navigate('#lab');
    });
    document.getElementById('lab-restart-panel').addEventListener('keydown', event => {
      if (event.key === 'Escape') { event.preventDefault(); document.getElementById('lab-cancel-restart').click(); }
    });
  }
  function intro() {
    const first = state.scenarios.findIndex(s => !s.completed);
    lab.innerHTML = `${top()}<p class="eyebrow"><span aria-hidden="true"></span> Put your judgment into practice</p>
      <h1 id="lab-title" tabindex="-1">The Decision Lab</h1>
      <p class="lab-lead">Three professional dilemmas. New evidence. A chance to reconsider.</p>
      <blockquote class="lab-message">“I don’t have to fear AI. I need to understand it, question it, and learn how to collaborate with it—without surrendering my own judgment.”</blockquote>
      <p>Practice directing AI through a changing situation: choose an approach, see its consequences, examine new evidence, and decide what people should retain. These fictional scenarios are learning exercises, not clinical guidance or factual research summaries.</p>
      <div class="lab-scenario-list">${content.scenarios.map((s,i) => `<article><p class="lab-meta">Scenario ${i+1} · ${escape(s.setting)}</p><h2>${s.title}</h2><p>${escape(s.takeaway)}</p>${state.scenarios[i].completed ? `<p class="lab-meta">Reflection completed</p><a class="text-link" href="${scenarioRoute(i,'choice')}">Revisit this scenario</a>` : ''}</article>`).join('')}</div>
      <div class="lab-actions"><a class="button" href="${hasProgress() ? state.lastRoute : '#lab/1/choice'}">${first === -1 ? 'Review my lab summary' : hasProgress() ? 'Resume the lab' : 'Begin the lab'}</a><a class="text-link" href="#assessment">Explore the Collaboration Compass</a></div>
      <p class="method-note">No scores and no automatic preference for Augment. The scope, evidence, risks, learner needs, and accountable human decisions matter more than the category label.</p>${privacyNote()}`;
    if (first === -1) lab.querySelector('.lab-actions .button').href = '#lab/summary';
    bindTop();
    return 'lab-title';
  }
  function modeOptions(s,data,revised) {
    return `<fieldset class="lab-choice-group"><legend>${escape(revised ? s.reconsider : s.question)}</legend><div class="options">${modes.map(mode => `<label class="option"><input type="radio" name="lab-${revised ? 'refined' : 'initial'}" value="${mode}" required ${data[revised ? 'refined' : 'initial'] === mode ? 'checked' : ''}><span><strong>${content.approaches[mode]}</strong>${revised ? `<span class="lab-option-scope">${s.refinements[mode].label}</span>` : ''}<span>${escape(revised ? s.refinements[mode].text : s.choices[mode])}</span></span></label>`).join('')}</div></fieldset>`;
  }
  function feedback(s,data) {
    const selected = data.criteria.map(id => ({id,criterion:content.criteria.find(c => c[0] === id)}));
    const missed = s.keyCriteria.filter(id => !data.criteria.includes(id));
    return `<div class="lab-allocation"><p class="lab-meta">Initial approach: ${content.approaches[data.initial]}</p><h2>Your refined scope: ${s.refinements[data.refined].label}</h2><p>${s.refinements[data.refined].feedback}</p></div>
      <section class="lab-panel"><h2>How your criteria shape the decision</h2><dl class="lab-criteria-feedback">${selected.map(({id,criterion}) => `<div><dt>${criterion[1]}</dt><dd>${s.criterionFeedback[id]}</dd></div>`).join('')}</dl></section>
      ${missed.length ? `<section class="lab-panel lab-consider"><h2>Also worth considering</h2><p>You do not have to select every criterion. These additional factors are especially relevant to this evidence:</p>${list(missed.map(id => content.criteria.find(c=>c[0]===id)[1]+': '+s.criterionFeedback[id]))}</section>` : '<p class="notice">Your selected criteria include the main tensions in this scenario. Naming them is a starting point; use the evidence below to explain how you will act.</p>'}
      <section class="lab-panel"><h2>A practical next step</h2><p>${s.refinements[data.refined].plan}</p></section>`;
  }
  function scenario(i,step) {
    const s = content.scenarios[i], data = state.scenarios[i], stage = stages.indexOf(step);
    const headings = {choice:s.title,consequence:'See the consequence',reconsider:'Reconsider with new evidence',criteria:'Name what changed your decision',feedback:'Make your reasoning visible',reflection:'Take the learning forward'};
    let body = '';
    if (step === 'choice') body = `<p class="lab-dilemma">${s.dilemma}</p><form id="lab-form">${modeOptions(s,data,false)}<div class="form-navigation"><a class="button button-secondary" href="${i ? scenarioRoute(i-1,'reflection') : '#lab'}">Back</a><button class="button" id="lab-next" type="submit" ${data.initial ? '' : 'disabled'}>See the consequence</button></div></form>`;
    if (step === 'consequence') {
      const c = s.consequences[data.initial];
      body = `<p class="lab-meta">Your initial approach: ${content.approaches[data.initial]}</p><section class="lab-consequence"><p class="eyebrow">What happens next</p><h2>${c.title}</h2><p>${c.text}</p><p class="lab-insight">${c.tradeoff}</p></section><p>Before settling on this approach, hear from someone who sees the work differently.</p>${navigation(i,step,'Reveal new evidence')}`;
    }
    if (step === 'reconsider') body = `<section class="lab-evidence"><p class="eyebrow">New information</p><h2>The situation has changed.</h2><p>${s.evidence}</p></section><p class="lab-meta">Your initial approach: ${content.approaches[data.initial]}. Keeping a category is allowed; make the responsibility boundaries explicit.</p><form id="lab-form">${modeOptions(s,data,true)}<div class="form-navigation"><a class="button button-secondary" href="${scenarioRoute(i,'consequence')}">Back</a><button class="button" id="lab-next" type="submit" ${data.refined ? '' : 'disabled'}>Identify my criteria</button></div></form>`;
    if (step === 'criteria') body = `<p>The new evidence: ${s.evidence}</p><p class="lab-meta">Your refined approach: ${s.refinements[data.refined].label}</p><form id="lab-form"><fieldset class="lab-choice-group"><legend>Which Collaboration Compass criteria or context lenses influenced your decision?</legend><p class="question-help" id="lab-criteria-help">Select at least one. Choose the factors you can connect to this situation; there is no score.</p><div class="lab-criteria-grid" aria-describedby="lab-criteria-help">${content.criteria.map(c => `<label class="option"><input type="checkbox" name="lab-criterion" value="${c[0]}" ${data.criteria.includes(c[0]) ? 'checked' : ''}><span><strong>${c[1]}</strong><span>${c[2]}</span></span></label>`).join('')}</div></fieldset><div class="form-navigation"><a class="button button-secondary" href="${scenarioRoute(i,'reconsider')}">Back</a><button class="button" type="submit" id="lab-next" ${data.criteria.length ? '' : 'disabled'}>Explore my feedback</button></div></form>`;
    if (step === 'feedback') { data.feedbackSeen = true; save(); body = `${feedback(s,data)}${navigation(i,step,'Reflect on this scenario')}`; }
    if (step === 'reflection') body = `<p class="lab-insight">${s.takeaway}</p><p class="lab-meta">Your refined scope: ${s.refinements[data.refined].label}</p><form id="lab-form"><label class="lab-reflection-label" for="lab-reflection">${s.reflectionPrompt}</label><p class="question-help" id="lab-reflection-help">Write a brief thought in your own words. Use fictional details only. Your reflection is private to this tab and is not graded.</p><textarea id="lab-reflection" maxlength="4000" rows="5" required aria-describedby="lab-reflection-help">${escape(data.reflection)}</textarea><div class="form-navigation"><a class="button button-secondary" href="${scenarioRoute(i,'feedback')}">Back</a><button class="button" type="submit" id="lab-next" ${data.reflection.trim() ? '' : 'disabled'}>${i === 2 ? 'Build my lab summary' : 'Continue to the next scenario'}</button></div></form>`;
    lab.innerHTML = `${top()}<p class="eyebrow"><span aria-hidden="true"></span> The Decision Lab</p><div class="progress-meta"><span>Scenario ${i+1} of 3 · Step ${stage+1} of 6</span><span>${s.title}</span></div><progress value="${i*6+stage+1}" max="18" aria-label="Scenario ${i+1} of 3, step ${stage+1} of 6"></progress><nav class="lab-steps" aria-label="Scenario steps"><ol>${stageLabels.map((label,n)=>`<li ${n === stage ? 'aria-current="step"' : ''} class="${n<stage ? 'lab-step-past' : ''}">${label}</li>`).join('')}</ol></nav><p class="lab-meta">${s.setting}</p><h1 id="lab-title" tabindex="-1">${headings[step]}</h1>${body}${privacyNote()}`;
    bindTop();
    const form = document.getElementById('lab-form');
    if (form) {
      form.addEventListener('change',event => {
        if (step === 'choice' || step === 'reconsider') {
          const prop = step === 'choice' ? 'initial' : 'refined';
          if (!modes.includes(event.target.value)) return;
          if (data[prop] !== event.target.value) { data[prop] = event.target.value; invalidate(data); }
          document.getElementById('lab-next').disabled = false;
        }
        if (step === 'criteria') {
          data.criteria = [...form.querySelectorAll('input:checked')].map(n=>n.value).filter(id=>criterionIds.includes(id)); invalidate(data);
          document.getElementById('lab-next').disabled = !data.criteria.length;
        }
        save();
      });
      if (step === 'reflection') document.getElementById('lab-reflection').addEventListener('input',event => {
        data.reflection = event.target.value; data.completed = false; state.finalDone = false; save();
        document.getElementById('lab-next').disabled = !data.reflection.trim();
      });
      form.addEventListener('submit',event => {
        event.preventDefault();
        if (step === 'choice' && data.initial) navigate(scenarioRoute(i,'consequence'));
        if (step === 'reconsider' && data.refined) navigate(scenarioRoute(i,'criteria'));
        if (step === 'criteria' && data.criteria.length) navigate(scenarioRoute(i,'feedback'));
        if (step === 'reflection' && data.reflection.trim()) {
          data.completed = true; save(); navigate(i === 2 ? '#lab/summary' : scenarioRoute(i+1,'choice'));
        }
      });
    }
    return 'lab-title';
  }
  function navigation(i,step,nextLabel) {
    const index = stages.indexOf(step);
    return `<div class="form-navigation"><a class="button button-secondary" href="${scenarioRoute(i,stages[index-1])}">Back</a><a class="button" href="${scenarioRoute(i,stages[index+1])}">${nextLabel}</a></div>`;
  }
  function summary() {
    lab.innerHTML = `${top()}<p class="eyebrow"><span aria-hidden="true"></span> Three scenarios · Your collaboration practice</p><h1 id="lab-title" tabindex="-1">${state.finalDone ? 'Judgment stays with you.' : 'Your Decision Lab summary'}</h1><p class="lab-lead">${state.finalDone ? 'You have completed The Decision Lab. Take this practice into your next collaboration.' : 'You have explored all three situations. Turn what you noticed into an intentional practice.'}</p><blockquote class="lab-message">“I don’t have to fear AI. I need to understand it, question it, and learn how to collaborate with it—without surrendering my own judgment.”</blockquote><div class="lab-summary-list">${content.scenarios.map((s,i)=>{const data=state.scenarios[i];return `<article class="lab-panel"><p class="lab-meta">Scenario ${i+1} · Initial approach: ${content.approaches[data.initial]}</p><h2>${s.title}</h2><h3>${s.refinements[data.refined].label}</h3><p>${s.refinements[data.refined].feedback}</p><p class="lab-meta">Your criteria: ${data.criteria.map(id=>content.criteria.find(c=>c[0]===id)[1]).join(', ')}</p><h3>Your reflection</h3><p class="lab-saved-reflection">${escape(data.reflection)}</p><p><strong>Take forward:</strong> ${s.takeaway}</p><a class="text-link" href="${scenarioRoute(i,'reconsider')}">Revisit this decision</a></article>`;}).join('')}</div><section class="lab-final"><h2>Your next collaboration</h2><form id="lab-final-form"><label class="lab-reflection-label" for="lab-final-reflection">What will you ask AI to do, what will you verify, and which judgment will you keep for yourself?</label><p id="lab-final-help" class="question-help">Write one practical commitment. No score or AI evaluation is applied to your reflection.</p><textarea id="lab-final-reflection" required maxlength="4000" rows="5" aria-describedby="lab-final-help">${escape(state.finalReflection)}</textarea><div class="lab-actions"><button class="button" id="lab-finish" type="submit" ${state.finalReflection.trim() ? '' : 'disabled'}>${state.finalDone ? 'Save my updated commitment' : 'Complete the lab'}</button><a class="text-link" href="${scenarioRoute(2,'reflection')}">Back to my last reflection</a></div></form><p class="status" id="lab-final-status" role="status">${state.finalDone ? 'Lab complete. Your commitment is saved in this tab.' : ''}</p></section><div class="lab-actions"><a class="button button-secondary" href="#assessment">Revisit the Collaboration Compass</a><a class="text-link" href="#landing">Return home</a></div>${privacyNote()}`;
    bindTop();
    document.getElementById('lab-final-reflection').addEventListener('input',event => {
      state.finalReflection = event.target.value; state.finalDone = false; save();
      document.getElementById('lab-finish').disabled = !state.finalReflection.trim(); document.getElementById('lab-final-status').textContent = '';
    });
    document.getElementById('lab-final-form').addEventListener('submit',event => {
      event.preventDefault(); if (!state.finalReflection.trim()) return;
      state.finalDone = true; save(); render('#lab/summary',true);
    });
    return 'lab-title';
  }
  function render(hash,moveFocus) {
    const target = route(hash);
    if (target.hash !== hash) history.replaceState(null,'',target.hash);
    if (!target.intro) { state.lastRoute = target.hash; save(); }
    restartOpen = false;
    const heading = target.intro ? intro() : target.summary ? summary() : scenario(target.i,target.step);
    document.title = 'The Decision Lab | Human–AI Collaboration Framework 2.0';
    if (moveFocus) focus(heading);
  }
  window.DecisionLab = {isRoute:hash=>hash === '#lab' || hash.startsWith('#lab/'),render};
})();
