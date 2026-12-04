const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM,VirtualConsole} = require('jsdom');
const content = require('../lab-data.js');
const root = path.resolve(__dirname,'..');
const key = 'framework2.decisionLab.v1';
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts = ['decision-rules.js','lab-data.js','decision-lab.js','script.js'];
const source = scripts.map(file=>fs.readFileSync(path.join(root,file),'utf8'));
let networkCalls = 0, paths = 0, reflectionCount = 0;
function context({hash='',stored,blocked=false}={}) {
  const errors=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(html,{url:'https://example.test/framework/'+hash,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
  const w=dom.window,d=w.document;w.scrollTo=()=>{};
  w.fetch=()=>{networkCalls++;throw Error('Network forbidden');};w.XMLHttpRequest=function(){networkCalls++;throw Error('Network forbidden');};
  if(stored!==undefined)w.sessionStorage.setItem(key,typeof stored==='string'?stored:JSON.stringify(stored));
  if(blocked)Object.defineProperty(w,'sessionStorage',{get(){throw Error('Storage blocked');}});
  source.forEach(code=>w.eval(code));
  const flush=async()=>{await new Promise(resolve=>w.setTimeout(resolve,20));};
  const go=async hash=>{w.location.hash=hash;await flush();};
  const click=async selector=>{const n=d.querySelector(selector);assert.ok(n,'Element exists: '+selector);n.click();await flush();};
  const input=(selector,value)=>{const n=d.querySelector(selector);assert.ok(n);n.value=value;n.dispatchEvent(new w.Event('input',{bubbles:true}));};
  const text=selector=>d.querySelector(selector)?.textContent;
  return {dom,w,d,errors,flush,go,click,input,text};
}
function validateDOM(c) {
  const ids=[...c.d.querySelectorAll('[id]')].map(n=>n.id);assert.equal(ids.length,new Set(ids).size,'Unique IDs');
  for(const n of c.d.querySelectorAll('#decision-lab input'))assert.ok(n.closest('label'),'Label for every decision control');
  assert.deepEqual(c.errors,[]);
}
async function runScenario(c,i,initial,refined,allCriteria=false) {
  const {d,click,go,input,text}=c;const s=content.scenarios[i];
  assert.equal(d.body.dataset.screen,'lab');assert.match(c.w.location.hash,new RegExp('#lab/'+(i+1)+'/choice'));
  assert.equal(d.querySelector('#lab-next').disabled,true);
  await click(`input[name="lab-initial"][value="${initial}"]`);
  // Back to overview and ordinary navigation retain the selected choice.
  await go('#lab');assert.match(text('#decision-lab .lab-actions a.button'),/Resume/);await click('#decision-lab .lab-actions a.button');
  assert.equal(d.querySelector('input[name="lab-initial"]:checked').value,initial);
  await click('#lab-next');assert.match(text('.lab-consequence'),new RegExp(s.consequences[initial].title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
  assert.ok(!d.querySelector('.lab-evidence'),'Evidence is revealed after consequence');
  await click('#decision-lab .form-navigation .button:last-child');assert.equal(d.querySelector('#lab-next').disabled,true);
  assert.ok(text('.lab-evidence').includes(s.evidence));
  await click(`input[name="lab-refined"][value="${refined}"]`);await click('#lab-next');
  assert.equal(d.querySelector('#lab-next').disabled,true,'Require at least one criterion');
  const criteria=allCriteria?content.criteria.map(x=>x[0]):[s.keyCriteria[0]];
  for(const id of criteria)await click(`input[name="lab-criterion"][value="${id}"]`);
  await click('#lab-next');assert.ok(text('.lab-allocation').includes(s.refinements[refined].feedback));
  for(const id of criteria)assert.ok(text('.lab-criteria-feedback').includes(s.criterionFeedback[id]));
  assert.equal(!!d.querySelector('.lab-consider'),!allCriteria);
  await click('#decision-lab .form-navigation .button:first-child');
  assert.deepEqual([...d.querySelectorAll('input[name="lab-criterion"]:checked')].map(n=>n.value),criteria);
  await click('#lab-next');await click('#decision-lab .form-navigation .button:last-child');
  assert.equal(d.querySelector('#lab-next').disabled,true,'Reflection requires learner text');
  input('#lab-reflection','   ');assert.equal(d.querySelector('#lab-next').disabled,true);
  const reflection=`I will keep ${s.title} under human direction and check the evidence. <img src=x onerror=alert(1)>`;
  input('#lab-reflection',reflection);await go('#landing');assert.equal(d.body.dataset.screen,'landing');
  await go(`#lab/${i+1}/reflection`);assert.equal(d.querySelector('#lab-reflection').value,reflection);
  // Skip link does not throw the learner out of the lab.
  await click('.skip-link');assert.equal(d.body.dataset.screen,'lab');assert.equal(d.activeElement.id,'main');
  await click('#lab-next');paths++;reflectionCount++;validateDOM(c);
}
(async()=>{
  // Every pair of initial/revised decisions in every scenario: 27 paths.
  for(const initial of ['automate','augment','human'])for(const refined of ['automate','augment','human']){
    const c=context();await c.click('.framework-nav a[href="#lab"]');assert.match(c.text('#lab-title'),/The Decision Lab/);
    await c.click('#decision-lab .lab-actions a.button');
    for(let i=0;i<3;i++)await runScenario(c,i,initial,refined,initial===refined);
    assert.equal(c.w.location.hash,'#lab/summary');assert.equal(c.d.querySelectorAll('.lab-summary-list article').length,3);
    assert.equal(c.d.querySelector('#lab-finish').disabled,true);assert.ok(!c.d.querySelector('#decision-lab img'),'Reflections are escaped');
    c.input('#lab-final-reflection','I will question the evidence and retain final judgment.');await c.click('#lab-finish');
    assert.match(c.text('#lab-final-status'),/Lab complete/);assert.match(c.text('#lab-title'),/Judgment stays with you/);
    const saved=JSON.parse(c.w.sessionStorage.getItem(key));assert.equal(saved.finalDone,true);
    const restored=context({hash:'#lab/summary',stored:saved});assert.match(restored.text('#lab-final-status'),/Lab complete/);
    assert.equal(restored.d.querySelector('#lab-final-reflection').value,saved.finalReflection);
    // Editing a decision updates feedback, preserves drafts, and invalidates completion.
    await restored.go('#lab/1/reconsider');await restored.click(`input[name="lab-refined"][value="${refined==='human'?'augment':'human'}"]`);
    await restored.go('#lab/summary');assert.notEqual(restored.w.location.hash,'#lab/summary');
    assert.ok(JSON.parse(restored.w.sessionStorage.getItem(key)).scenarios[0].reflection.includes('human direction'));
    // Confirmation cancellation preserves state; confirmed restart clears only the lab.
    await restored.click('#lab-restart');await restored.click('#lab-cancel-restart');assert.ok(restored.w.sessionStorage.getItem(key));
    await restored.click('#lab-restart');await restored.click('#lab-confirm-restart');assert.equal(restored.w.location.hash,'#lab');assert.equal(restored.w.sessionStorage.getItem(key),null);
    await restored.go('#lab/summary');assert.equal(restored.w.location.hash,'#lab/1/choice');assert.equal(restored.d.querySelectorAll('#decision-lab input:checked').length,0);
    validateDOM(restored);restored.dom.window.close();c.dom.window.close();
  }
  // Each authored criterion is contextual, and distinct choices have distinct consequences.
  for(const s of content.scenarios){assert.equal(new Set(Object.values(s.consequences).map(x=>x.text)).size,3);for(const [id]of content.criteria)assert.ok(s.criterionFeedback[id].length>30);for(const id of s.keyCriteria)assert.ok(s.criterionFeedback[id]);}
  // Invalid and incomplete deep links cannot bypass evidence/decision prerequisites.
  for(const hash of ['#lab/3/reflection','#lab/2/criteria','#lab/summary']){const c=context({hash});assert.equal(c.w.location.hash,'#lab/1/choice');c.dom.window.close();}
  const invalid=context({hash:'#lab/unknown',stored:'invalid json'});assert.equal(invalid.w.location.hash,'#lab');validateDOM(invalid);invalid.dom.window.close();
  const malicious=context({hash:'#lab/summary',stored:{version:1,scenarios:[{initial:'<script>',refined:'automate',criteria:['bad'],reflection:'',completed:true}],lastRoute:'#lab/summary'}});assert.equal(malicious.w.location.hash,'#lab/1/choice');validateDOM(malicious);malicious.dom.window.close();
  const blocked=context({hash:'#lab',blocked:true});assert.match(blocked.text('#lab-save-note'),/storage is unavailable/);await blocked.click('#decision-lab .lab-actions a.button');await blocked.click('input[value="augment"]');await blocked.go('#landing');await blocked.go('#lab/1/choice');assert.equal(blocked.d.querySelector('input:checked').value,'augment');validateDOM(blocked);blocked.dom.window.close();
  // The framework and lab preserve independent answers and independent restart scopes.
  const separate=context();await separate.go('#assessment');await separate.click('input[value="low"]');await separate.go('#lab/1/choice');await separate.click('input[value="augment"]');await separate.go('#assessment/1');assert.equal(separate.d.querySelector('#assessment input:checked').value,'low');await separate.click('#assessment [data-action="restart"]');await separate.click('#assessment input[value="moderate"]');await separate.go('#lab/1/choice');assert.equal(separate.d.querySelector('#decision-lab input:checked').value,'augment');await separate.click('#lab-restart');await separate.click('#lab-confirm-restart');await separate.go('#assessment/1');assert.equal(separate.d.querySelector('#assessment input:checked').value,'moderate');validateDOM(separate);separate.dom.window.close();
  assert.equal(networkCalls,0);
  console.log(`PASS: ${paths} initial/revised scenario paths; ${reflectionCount} scenario reflections; all final summaries; selected/missed criteria feedback; navigation; independent state; refresh recovery; safe storage fallback; skip-link focus; restart confirmation; deep-link guards; escaped reflections; no network calls or DOM errors.`);
})().catch(error=>{console.error(error);process.exitCode=1;});

