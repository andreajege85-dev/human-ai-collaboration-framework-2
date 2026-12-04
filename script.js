(() => {
  'use strict';
  const rules = window.FrameworkRules;
  const answers = {};
  const reflection = {};
  let followUp = null;
  let currentQuestion = 0;
  let lastScreenRoute = window.location.hash === '#main' ? '#landing' : window.location.hash;
  const landing = document.getElementById('landing');
  const assessment = document.getElementById('assessment');
  const results = document.getElementById('results');
  const compassHistory = document.getElementById('compass-history');
  const lab = document.getElementById('decision-lab');
  const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
  const ordered = items => `<ol>${items.map(item => `<li>${item}</li>`).join('')}</ol>`;
  const complete = () => rules.questions.every(q => answers[q.id]);
  const optionLabel = (q, value) => q.options.find(o => o[0] === value);
  const performanceOptions = [['accurate','The output was accurate and useful.'],['correction','The output required significant correction.'],['unreliable','The output was inaccurate, inappropriate, or could not be verified.']];
  const understandingOptions = [['yes','Yes, it strengthened my understanding.'],['somewhat','Somewhat, but I still needed additional support.'],['no','No, I became too dependent on its output.']];
  function go(hash) {
    if (window.location.hash === hash) render(true);
    else window.location.hash = hash;
  }
  function reset() {
    for (const key of Object.keys(answers)) delete answers[key];
    clearReflection();
    results.replaceChildren();
    go('#assessment/1');
  }
  function clearReflection() {
    for (const key of Object.keys(reflection)) delete reflection[key];
    followUp = null;
  }
  function focusScreen(id) {
    document.getElementById(id).focus({preventScroll:true});
    window.scrollTo(0, 0);
  }
  function renderQuestion() {
    const q = rules.questions[currentQuestion];
    assessment.innerHTML = `
      <div class="screen-top"><a class="text-link" href="#landing">Return home</a><button type="button" class="quiet-button" data-action="restart">Start over</button></div>
      <p class="eyebrow"><span aria-hidden="true"></span> The Collaboration Compass</p>
      <div class="progress-meta"><span>Question ${currentQuestion + 1} of 6</span><span>${q.name}</span></div>
      <progress max="6" value="${currentQuestion + 1}" aria-label="Assessment question ${currentQuestion + 1} of 6"></progress>
      <h1 id="assessment-title" tabindex="-1">${q.text}</h1>
      <p id="question-help" class="question-help">${q.help}</p>
      <form id="question-form">
        <fieldset aria-describedby="question-help"><legend class="sr-only">${q.text}</legend>
        <div class="options">${q.options.map(o => `<label class="option"><input type="radio" name="answer" value="${o[0]}" required ${answers[q.id] === o[0] ? 'checked' : ''}><span><strong>${o[1]}</strong><span>${o[2]}</span></span></label>`).join('')}</div>
        </fieldset>
        <div id="privacy-reminder" class="notice" role="status" ${q.id !== 'sensitivity' || !answers.sensitivity || answers.sensitivity === 'no' ? 'hidden' : ''}><strong>Protect the information.</strong><p>${rules.privacy}</p></div>
        <div class="form-navigation"><a class="button button-secondary" href="${currentQuestion ? '#assessment/' + currentQuestion : '#landing'}">Back</a><button class="button" id="continue" type="submit" ${!answers[q.id] ? 'disabled' : ''}>${currentQuestion === 5 ? 'See my recommendation' : 'Continue'}</button></div>
        <p class="local-note">Select an option to continue. Responses stay in memory in this tab and clear when you reload. No responses are collected or transmitted.</p>
      </form>`;
    assessment.querySelector('[data-action="restart"]').addEventListener('click', reset);
    assessment.querySelectorAll('input[name="answer"]').forEach(input => input.addEventListener('change', () => {
      if (answers[q.id] !== input.value) clearReflection();
      answers[q.id] = input.value;
      document.getElementById('continue').disabled = false;
      if (q.id === 'sensitivity') document.getElementById('privacy-reminder').hidden = input.value === 'no';
    }));
    document.getElementById('question-form').addEventListener('submit', event => {
      event.preventDefault();
      if (!answers[q.id]) return;
      go(currentQuestion === 5 ? '#results' : '#assessment/' + (currentQuestion + 2));
    });
  }
  function reflectionGroup(id, text, options) {
    return `<fieldset class="reflection-group"><legend>${text}</legend><div class="options compact">${options.map(o => `<label class="option"><input type="radio" name="${id}" value="${o[0]}" required ${reflection[id] === o[0] ? 'checked' : ''}><span>${o[1]}</span></label>`).join('')}</div></fieldset>`;
  }
  function showFollowUp() {
    const panel = document.getElementById('follow-up');
    panel.hidden = !followUp;
    if (!followUp) return;
    panel.innerHTML = `<p class="eyebrow"><span aria-hidden="true"></span> After reflection</p><h3 id="follow-up-title" tabindex="-1">${followUp.title}</h3>${list(followUp.guidance)}<p class="muted">This follow-up adjusts responsibility based on your experience. Your original assessment remains above for comparison. Revise your answers if the task or evidence has changed.</p><a class="text-link" href="#assessment/1">Revise my assessment</a>`;
  }
  function renderResults() {
    const result = rules.recommend(answers);
    results.innerHTML = `
      <div class="screen-top no-print"><a class="text-link" href="#assessment/6">Back to assessment</a><button type="button" class="quiet-button" data-action="restart">Start over</button></div>
      <div id="print-summary">
        <p class="eyebrow"><span aria-hidden="true"></span> Your collaboration approach</p>
        <h1 id="results-title" tabindex="-1">${result.title}</h1>
        <p class="result-intro">${result.summary}</p>
        <section class="reason-panel" aria-labelledby="reason-title"><h2 id="reason-title">Why this approach fits</h2>${list(result.reasons)}</section>
        <details class="factor-details" open><summary>Your decision factors</summary><dl class="factors">${rules.questions.map(q => { const o = optionLabel(q, answers[q.id]); return `<div><dt>${q.name}</dt><dd><strong>${o[1]}</strong><span>${o[2]}</span></dd></div>`; }).join('')}</dl></details>
        <div class="responsibilities"><section class="detail-card"><p class="eyebrow">AI’s contribution</p><h2>What AI Can Do</h2>${list(result.ai)}</section><section class="detail-card human-card"><p class="eyebrow">Your authority</p><h2>What You Should Retain</h2>${list(result.retain)}</section></div>
        <section class="checkpoints"><h2>Verification &amp; safety checkpoints</h2>${list(result.checkpoints)}</section>
        <section class="plan"><p class="eyebrow"><span aria-hidden="true"></span> Put it into practice</p><h2>Your next-step collaboration plan</h2>${ordered(result.plan)}</section>
        <p class="method-note">A rules-based guide, not a guarantee of suitability. Safety, ethics, privacy, and verifiability take precedence over convenience. High risk, essential human judgment, or unreliable verification leads to human-led work. Automation requires all six least-restrictive conditions. Sensitive data with moderate risk also defaults to human-led work.</p>
      </div>
      <div class="result-actions no-print"><button type="button" class="button" id="print-results">Print results</button><button type="button" class="button button-secondary" id="copy-results">Copy Results</button><a class="text-link" href="#assessment/1">Revise my answers</a></div>
      <p id="copy-status" class="status no-print" role="status"></p>
      <div id="copy-fallback" class="notice no-print" hidden><label for="copy-text">Copy your summary manually: select the text and use your device’s Copy command.</label><textarea id="copy-text" readonly rows="12"></textarea></div>
      <section class="reflection-section" aria-labelledby="reflection-title">
        <p class="eyebrow"><span aria-hidden="true"></span> Return after working with AI</p><h2 id="reflection-title">Evaluate the Collaboration.</h2><p>Reflect on what happened before deciding how to collaborate next time.</p>
        <form id="reflection-form" class="no-print">
          ${reflectionGroup('performance','After working with AI, how well did the collaboration perform?',performanceOptions)}
          ${reflectionGroup('understanding','Did using AI support your own understanding and decision-making?',understandingOptions)}
          <button class="button" id="reflect-button" type="submit" ${!reflection.performance || !reflection.understanding ? 'disabled' : ''}>Reconsider my approach</button>
        </form>
        <div id="reflection-print" class="print-only"></div>
        <div id="follow-up" class="follow-up" hidden></div>
      </section>
      ${compassHistory.innerHTML}
      <aside class="lab-results-entry no-print" aria-labelledby="lab-results-title"><p class="eyebrow"><span aria-hidden="true"></span> Your next learning activity</p><h2 id="lab-results-title">Put The Collaboration Compass into practice.</h2><p>You have explored how to determine human and AI responsibilities. Next, apply those principles in The Decision Lab through three branching scenarios and reflection. Your Compass answers remain here while you practice.</p><a class="button" href="#lab">Enter The Decision Lab</a></aside>`;
    results.querySelector('[data-action="restart"]').addEventListener('click', reset);
    document.getElementById('print-results').addEventListener('click', () => { updateReflectionPrint(); window.print(); });
    document.getElementById('copy-results').addEventListener('click', copyResults);
    document.getElementById('reflection-form').addEventListener('change', event => {
      if (!['performance','understanding'].includes(event.target.name)) return;
      reflection[event.target.name] = event.target.value;
      followUp = null;
      showFollowUp();
      document.getElementById('reflect-button').disabled = !reflection.performance || !reflection.understanding;
    });
    document.getElementById('reflection-form').addEventListener('submit', event => {
      event.preventDefault();
      if (!reflection.performance || !reflection.understanding) return;
      followUp = rules.reflect(answers, reflection);
      showFollowUp(); updateReflectionPrint();
      document.getElementById('follow-up-title').focus();
    });
    showFollowUp(); updateReflectionPrint();
  }
  function updateReflectionPrint() {
    const node = document.getElementById('reflection-print');
    if (!node) return;
    node.textContent = followUp ? 'Output: ' + performanceOptions.find(o => o[0] === reflection.performance)[1] + ' Understanding: ' + understandingOptions.find(o => o[0] === reflection.understanding)[1] : 'Reflection has not been completed.';
  }
  function summaryText() {
    const r = rules.recommend(answers);
    const block = (heading, items) => '\n' + heading + '\n' + items.map(x => '• ' + x).join('\n');
    let text = 'Human–AI Collaboration Framework 2.0\n\n' + r.title + '\n' + r.summary;
    text += block('Why this approach fits',r.reasons);
    text += block('Your decision factors', rules.questions.map(q => {const o = optionLabel(q,answers[q.id]); return q.name + ': ' + o[1] + ' — ' + o[2];}));
    text += block('What AI Can Do',r.ai) + block('What You Should Retain',r.retain) + block('Verification & safety checkpoints',r.checkpoints) + block('Next-step collaboration plan',r.plan);
    if (followUp) text += '\n\nEvaluate the Collaboration\n' + performanceOptions.find(o => o[0] === reflection.performance)[1] + '\n' + understandingOptions.find(o => o[0] === reflection.understanding)[1] + '\nFollow-up: ' + followUp.title + block('Guidance',followUp.guidance);
    return text + '\n\nSafety, ethics, privacy, and verifiability take priority. This rules-based guide does not guarantee suitability.\nThoughtful technology. Intentional decisions.';
  }
  async function copyResults() {
    const text = summaryText();
    const status = document.getElementById('copy-status');
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      document.getElementById('copy-fallback').hidden = true;
      status.textContent = 'Results copied.';
    } catch (_) {
      const fallback = document.getElementById('copy-fallback');
      fallback.hidden = false;
      const textarea = document.getElementById('copy-text');
      textarea.value = text; textarea.focus(); textarea.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch (_) { /* Manual selection remains available. */ }
      status.textContent = copied ? 'Results copied. A selectable copy is also available below.' : 'Automatic copying is unavailable. Your summary is selected below for manual copying.';
    }
  }
  function render(moveFocus) {
    let hash = window.location.hash;
    // A skip-to-content anchor moves focus; it must not switch learning screens.
    if (hash === '#main') {
      hash = lastScreenRoute || '#landing';
      history.replaceState(null,'',hash);
      if (document.body.dataset.screen) { document.getElementById('main').focus(); return; }
    }
    lastScreenRoute = hash;
    let screen = window.DecisionLab && window.DecisionLab.isRoute(hash) ? 'lab' : hash === '#results' ? 'results' : /^#assessment(?:\/[1-6])?$/.test(hash) ? 'assessment' : 'landing';
    if (screen === 'results' && !complete()) {
      history.replaceState(null,'','#assessment/' + (rules.questions.findIndex(q => !answers[q.id]) + 1));
      screen = 'assessment';
    }
    landing.hidden = screen !== 'landing';
    assessment.hidden = screen !== 'assessment';
    results.hidden = screen !== 'results';
    lab.hidden = screen !== 'lab';
    document.body.dataset.screen = screen;
    document.querySelector('.edition').textContent = screen === 'lab' ? 'The Decision Lab' : 'The Collaboration Compass';
    document.querySelectorAll('.framework-nav a').forEach(link => {
      if (link.getAttribute('href') === (screen === 'lab' ? '#lab' : screen === 'landing' ? '#landing' : '#assessment')) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    if (screen === 'lab') { window.DecisionLab.render(window.location.hash,moveFocus); return; }
    if (screen === 'assessment') {
      const requested = Number(window.location.hash.split('/')[1] || 1) - 1;
      const firstMissing = rules.questions.findIndex(q => !answers[q.id]);
      currentQuestion = firstMissing === -1 ? requested : Math.min(requested,firstMissing);
      if (currentQuestion !== requested) history.replaceState(null,'','#assessment/' + (currentQuestion + 1));
      renderQuestion();
    }
    if (screen === 'results') renderResults();
    document.title = (screen === 'landing' ? '' : screen === 'assessment' ? 'The Collaboration Compass | ' : 'Your Recommendation | ') + 'Human–AI Collaboration Framework 2.0';
    if (moveFocus) focusScreen(screen === 'landing' ? 'main' : screen === 'assessment' ? 'assessment-title' : 'results-title');
  }
  window.addEventListener('hashchange', () => render(true));
  let factorsWereOpen = true;
  window.addEventListener('beforeprint', () => {
    updateReflectionPrint();
    const factors = results.querySelector('details');
    if (factors) { factorsWereOpen = factors.open; factors.open = true; }
  });
  window.addEventListener('afterprint', () => {
    const factors = results.querySelector('details');
    if (factors) factors.open = factorsWereOpen;
  });
  render(false);
})();
