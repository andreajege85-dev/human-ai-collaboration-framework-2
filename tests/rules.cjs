const assert = require('node:assert/strict');
const rules = require('../decision-rules.js');
let count = 0; const categories = {automate:0,augment:0,human:0};
const baseline = {risk:'low',complexity:'routine',verification:'easy',judgment:'minimal',learning:'no',sensitivity:'no'};
function walk(i,a) {
 if(i<rules.questions.length) {const q=rules.questions[i]; for(const o of q.options) walk(i+1,{...a,[q.id]:o[0]}); return;}
 const r=rules.recommend(a);count++;categories[r.category]++;
 assert.deepEqual(r,rules.recommend(a),'deterministic');
 if(a.risk==='high'||a.judgment==='essential'||a.verification==='unreliable') assert.equal(r.category,'human');
 if(a.sensitivity!=='no'||a.learning!=='no'||a.risk!=='low'||a.complexity!=='routine'||a.verification!=='easy'||a.judgment!=='minimal') assert.notEqual(r.category,'automate');
 if(a.sensitivity!=='no') assert.ok(r.checkpoints.includes(rules.privacy));
 if(a.learning!=='no') assert.match(r.ai.join(' '),/hints|feedback/);
 for(const performance of ['accurate','correction','unreliable']) for(const understanding of ['yes','somewhat','no']) {
  const f=rules.reflect(a,{performance,understanding});
  const rank={human:0,augment:1,automate:2};assert.ok(rank[f.category]<=rank[r.category]);
  if(performance==='unreliable')assert.equal(f.category,'human');
  if(understanding==='no')assert.notEqual(f.category,'automate');
 }
}
walk(0,{});
assert.equal(count,729);assert.equal(categories.automate,1);
assert.equal(rules.recommend({...baseline,judgment:'important'}).category,'augment');
assert.equal(rules.recommend({...baseline,risk:'moderate',sensitivity:'possibly'}).category,'human');
assert.throws(()=>rules.recommend({}));assert.throws(()=>rules.recommend({...baseline,risk:'invalid'}));assert.throws(()=>rules.reflect(baseline,{}));
console.log(JSON.stringify({passed:true,assessmentCombinations:count,categories,reflectionCombinations:count*9}));

