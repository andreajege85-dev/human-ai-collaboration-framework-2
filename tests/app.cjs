const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM,VirtualConsole} = require('jsdom');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const errors=[]; const consoleBridge=new VirtualConsole();consoleBridge.on('jsdomError',e=>errors.push(e.message));
const dom=new JSDOM(html,{url:'https://example.test/framework/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:consoleBridge});
const w=dom.window, d=w.document;w.scrollTo=()=>{};
let prints=0; w.print=()=>{prints++;w.dispatchEvent(new w.Event('beforeprint'));};
for(const file of ['decision-rules.js','script.js'])w.eval(fs.readFileSync(path.join(root,file),'utf8'));
const tick=()=>new Promise(r=>setTimeout(r,20));
const click=async selector=>{const node=d.querySelector(selector);assert.ok(node,'Exists: '+selector);node.click();await tick();};
const select=async value=>click('input[name="answer"][value="'+value+'"]');
const go=async hash=>{w.location.hash=hash;await tick();};
const checked=()=>d.querySelector('input[name="answer"]:checked')?.value;
const baseline=['low','routine','easy','minimal','no','no'];
async function complete(values){for(let i=0;i<6;i++){await select(values[i]);await click('#continue');}}
(async()=>{
 assert.equal(d.body.dataset.screen,'landing');
 await click('a[href="#assessment"]');assert.equal(d.body.dataset.screen,'assessment');
 assert.equal(d.activeElement.id,'assessment-title');assert.ok(d.querySelector('#continue').disabled);
 // Every question blocks progression, retains answers, and supports backward/forward navigation.
 for(let i=0;i<6;i++){
  assert.equal(d.querySelector('progress').value,i+1);
  assert.ok(d.querySelector('#continue').disabled);
  await select(baseline[i]);assert.equal(checked(),baseline[i]);
  if(i>0){await click('.form-navigation a');assert.equal(checked(),baseline[i-1]);await click('#continue');assert.equal(checked(),baseline[i]);}
  await click('#continue');
 }
 assert.equal(d.body.dataset.screen,'results');assert.match(d.querySelector('#results-title').textContent,/Automate with Oversight/);
 assert.equal(d.querySelectorAll('.factors>div').length,6);
 // Successful clipboard, failed clipboard with legacy fallback, and manual fallback.
 let copied='';Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async t=>{copied=t;}}});
 await click('#copy-results');assert.match(copied,/What AI Can Do/);assert.match(d.querySelector('#copy-status').textContent,/Results copied/);
 Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:undefined});d.execCommand=()=>true;
 await click('#copy-results');assert.equal(d.querySelector('#copy-fallback').hidden,false);assert.match(d.querySelector('#copy-status').textContent,/Results copied/);
 d.execCommand=()=>false;await click('#copy-results');assert.match(d.querySelector('#copy-status').textContent,/manual copying/);assert.ok(d.querySelector('#copy-text').value.includes('Automate with Oversight'));
 // Print dispatch and expanded factors; afterprint restores collapsed state.
 d.querySelector('details').open=false;await click('#print-results');assert.equal(prints,1);assert.equal(d.querySelector('details').open,true);
 w.dispatchEvent(new w.Event('afterprint'));assert.equal(d.querySelector('details').open,false);
 // Reflection prevents empty submissions and never raises autonomy.
 assert.ok(d.querySelector('#reflect-button').disabled);
 await click('input[name="performance"][value="accurate"]');assert.ok(d.querySelector('#reflect-button').disabled);
 await click('input[name="understanding"][value="yes"]');await click('#reflect-button');assert.match(d.querySelector('#follow-up').textContent,/does not justify increasing/);
 await click('input[name="performance"][value="unreliable"]');assert.equal(d.querySelector('#follow-up').hidden,true);
 await click('input[name="understanding"][value="no"]');await click('#reflect-button');assert.match(d.querySelector('#follow-up-title').textContent,/Human-Led/);assert.match(d.querySelector('#follow-up').textContent,/Reduce direct answer generation/);
 assert.equal(d.activeElement.id,'follow-up-title');
 Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async t=>copied=t}});await click('#copy-results');assert.match(copied,/Follow-up: Human-Led/);
 await click('#print-results');assert.match(d.querySelector('#reflection-print').textContent,/could not be verified/);w.dispatchEvent(new w.Event('afterprint'));
 // Reassessment keeps prior selections, then invalidates old reflection when changed.
 await go('#assessment/1');assert.equal(checked(),'low');await select('moderate');await go('#results');assert.match(d.querySelector('#results-title').textContent,/Augment/);assert.equal(d.querySelector('#follow-up').hidden,true);assert.ok(d.querySelector('#reflect-button').disabled);
 // Restart clears all answers, generated results, and guards deep links.
 await click('#results [data-action="restart"]');assert.equal(checked(),undefined);assert.equal(d.querySelector('#results').innerHTML,'');
 await go('#results');assert.equal(d.body.dataset.screen,'assessment');assert.ok(d.querySelector('#continue').disabled);
 await go('#assessment/6');assert.match(w.location.hash,/#assessment\/1/);
 // Browser Back and Forward navigate while preserving answered values.
 await select('low');await click('#continue');await select('routine');w.history.back();await tick();assert.equal(checked(),'low');w.history.forward();await tick();assert.equal(checked(),'routine');
 // High-risk and sensitive scenarios render human authority and privacy notices.
 await click('#assessment [data-action="restart"]');await complete(['high','high','unreliable','essential','yes','possibly']);
 assert.match(d.querySelector('#results-title').textContent,/Human-Led/);assert.match(d.querySelector('.human-card').textContent,/Qualified humans/);assert.match(d.querySelector('.checkpoints').textContent,/unapproved/);assert.match(d.querySelector('.detail-card').textContent,/guiding questions/);
 await go('#assessment/6');assert.equal(d.querySelector('#privacy-reminder').hidden,false);await select('no');assert.equal(d.querySelector('#privacy-reminder').hidden,true);await select('yes');assert.equal(d.querySelector('#privacy-reminder').hidden,false);await select('possibly');assert.equal(d.querySelector('#privacy-reminder').hidden,false);
 // Native semantics, linked assets, evolution link, unique IDs, and no placeholders.
 assert.equal(d.querySelectorAll('fieldset').length>=1,true);
 const ids=[...d.querySelectorAll('[id]')].map(n=>n.id);assert.equal(new Set(ids).size,ids.length);
 for(const n of d.querySelectorAll('[src],link[href]')){const asset=n.getAttribute('src')||n.getAttribute('href');assert.ok(fs.existsSync(path.join(root,asset)),asset);}
 const original=d.querySelector('#evolution a');assert.equal(original.target,'_blank');assert.match(original.rel,/noopener/);
 assert.ok(!/coming in a future milestone|Assessment preview/.test(d.body.textContent));
 assert.deepEqual(errors,[]);
 console.log('PASS: six-question gating, progress, back/forward retention, all three results, privacy reminders, reassessment, reflection, restart/deep-link guards, focus transfer, print events, clipboard success + legacy + manual fallbacks, linked assets, unique IDs, and no runtime errors in jsdom.');
 dom.window.close();
})().catch(e=>{console.error(e);dom.window.close();process.exitCode=1;});

