const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const events = {}, storage = new Map();
let pending;
const ctx = {
  console, document: { getElementById: () => ({}) },
  setInterval() {}, clearTimeout() { pending = null; }, setTimeout(fn) { pending = fn; },
  addEventListener(name, fn) { events[name] = fn; },
  location: { reload() { events.beforeunload(); } },
  localStorage: {
    getItem: k => storage.get(k), setItem: (k,v) => storage.set(k,v), removeItem: k => storage.delete(k)
  }
};
ctx.window = ctx;
const run = file => vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
run('app/js/core.js');
const B = ctx.BEA;
for (const name of ['exams','new-chapters','gs-index','stet-syllabus']) run('content/index/' + name + '.js');
run('app/js/content.js');
run('app/js/planner.js');
B.buildCatalog();
console.log('Chapters',Object.keys(B.cat.chapters).length);
assert.ok(Object.keys(B.cat.chapters).length >= 185);
for (const path of ['combined','tre','stet','cce']) {
  const plan = B.buildPlan({path, strict120:true});
  assert.equal(plan.days.length,150);
  assert.ok(plan.days.every(d => d.total > 0 && d.total <= 120));
  assert.ok(plan.capacity.total <= 18000);
  const short = plan.days.flatMap(d => d.tasks).filter(t => t.href.includes('kind=short'));
  if (path !== 'cce') assert.ok(short.length);
  console.log(path,plan.capacity.total,'minutes,',short.length,'short mocks');
}
const task = B.plan().days[0].tasks[0];
B.setTaskDone(task,true);
B.state.profile.strict120 = true;
assert.equal(B.taskDone(task),false);
B.state.profile.strict120 = false;
assert.equal(B.taskDone(task),true);
B.state.progress.saved = {read:{}};
const backup = B.exportState();
B.state.progress = {};
B.save(true);
assert.throws(() => B.importState('{"v":1,"progress":{},"settings":null}'));
B.save();
B.importState(backup);
assert.equal(pending,null);
assert.ok(JSON.parse(storage.get('bea2027.v1')).progress.saved);
run('app/js/core.js');
ctx.BEA.save();
ctx.BEA.resetState();
assert.equal(pending,null);
assert.equal(storage.size,0);
console.log('Restore, reset and checklist checks passed');
const test = {document:{getElementById:()=>({})},console};
test.window=test;
for (const [,src,body] of fs.readFileSync('tests/tests.html','utf8').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
  vm.runInNewContext(src ? fs.readFileSync('tests/'+src,'utf8') : body,test);
console.log(test.TEST_RESULT);
assert.equal(test.TEST_RESULT.fail,0);

// Shared lessons must retain stable question IDs across chapter switches.
async function checkSharedLessons() {
  // Simulate a fresh page after the reload test, including its new registry.
  run('app/js/core.js');
  for (const name of ['exams','new-chapters','gs-index','stet-syllabus']) run('content/index/' + name + '.js');
  run('app/js/content.js');
  run('app/js/planner.js');
  B.buildCatalog();
  const globals = fs.readFileSync('index.html','utf8').match(/<script>([^<]*var LESSONS=[^<]*)<\/script>/);
  vm.runInNewContext(globals[1],ctx);
  const loaded = new Set();
  B.load = async file => {
    if (!loaded.has(file)) { run(file); loaded.add(file); }
  };
  const ids = ['SE.1','SE.2','SE.3','SE.4','SE.5'];
  const lessons = await Promise.all(ids.map(id => B.getLesson(id)));
  const first = lessons[0].practice[0].id;
  assert.ok(first.startsWith('SE.1:'));
  await B.getLesson('SE.3');
  assert.equal((await B.getLesson('SE.1')).practice[0].id, first);
  const pool = await B.questionPool({chapters:ids});
  const questions = pool.filter(q => q.src === 'ai-new');
  assert.equal(questions.length,81);
  assert.equal(new Set(questions.map(q=>q.id)).size, questions.length);
  for (const id of ids) {
    const c = B.cat.chapters[id];
    const topics = lessons[ids.indexOf(id)].topics.slice(c.firstTopic,c.firstTopic+c.topicCount);
    const items = questions.filter(q => q.lesson === id);
    assert.equal(items.filter(q=>q.id.includes('portal-')).length,1);
    assert.ok(items.every(q=>topics.some(t=>t.id===q.topicId)));
  }
  console.log('Software Engineering topic mapping and shared practice checks passed');
  const byId = {};
  for (const ch of Object.values(B.cat.chapters)) {
    const l = byId[ch.id] = await B.getLesson(ch.id);
    assert.ok(l.topics.length, ch.id);
    if (ch.topicCount) assert.ok(ch.firstTopic + ch.topicCount <= l.topics.length, ch.id);
  }
  for (const path of ['combined','tre','stet','cce']) {
    for (const strict120 of [false,true]) {
      const plan = B.buildPlan({path, strict120});
      const extra = B.extensionDays(plan);
      assert.ok(extra.every(d=>d.total<=120));
      assert.equal(new Set(extra.flatMap(d=>d.tasks.map(t=>t.id))).size,plan.unscheduled.length);
      const assignments = plan.days.flatMap(d=>d.tasks).filter(t=>t.kind==='learn');
      for (const task of assignments) {
        const lesson = byId[task.chapter];
        assert.ok(lesson.topics[task.topic],task.chapter+' topic '+task.topic);
      }
    }
  }
  const all = await B.questionPool({pyq:true});
  assert.equal(new Set(all.map(q=>q.id)).size,all.length);
  for (const q of all) assert.ok(q.options[q.answer],q.id);
  const scored = B.pyqQuestions();
  assert.ok(scored.every(q=>!B.pyqFlag(q.id)));
  assert.equal(scored.filter(q=>q.exam==='70th CCE Prelims').length,140);
  assert.equal(scored.filter(q=>q.exam==='70th CCE Prelims (Re-exam)').length,0);
  for (const key of Object.values(B.data['series-keys'])) assert.match(key.answers,/^[A-E-]{150}$/);
  console.log('Chapter routes, eight schedules and '+all.length+' question IDs passed. CCE scored:',scored.length);
}
checkSharedLessons().catch(error => { console.error(error); process.exitCode = 1; });
