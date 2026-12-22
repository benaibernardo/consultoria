const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('Code.gs','utf8'),html=JSON.parse(src.match(/function getStudentPage_\(\)\{return ("(?:[^"\\]|\\[\s\S])*");\}/)[1]),js=html.split('<script>')[1].split('</script>')[0];
const persistence=js.slice(js.indexOf('const displayMemory='),js.indexOf('function applyDisplayPreferences('));
const tour=js.slice(js.indexOf('// Increment this revision'),js.length);
const nodes=new Map(),kv=new Map(),timers=new Map();let seq=0,rect=null,post=0;
function node(id){if(!nodes.has(id))nodes.set(id,{open:false,display:'none',dataset:{},style:{},classList:{contains:()=>true},addEventListener(){},getBoundingClientRect:()=>({height:180}),focus(){},showModal(){this.open=true},close(){this.open=false}});return nodes.get(id)}
const env={currentData:{noticeScope:'student-a'},studentLoadVersion:1,guideActiveIndex:null,innerWidth:390,innerHeight:844,
 localStorage:{getItem:k=>kv.get(k)??null,setItem:(k,v)=>kv.set(k,v)},document:{getElementById:node,querySelectorAll:()=>rect?[{getBoundingClientRect:()=>rect,closest:()=>null}]:[]},window:{addEventListener(){}},getComputedStyle:e=>({display:e.display,visibility:'visible'}),setTimeout:f=>{timers.set(++seq,f);return seq},clearTimeout:id=>timers.delete(id),studentRpc(){post++;throw Error('unexpected RPC')}};
const ctx=vm.createContext(env);vm.runInContext(persistence+tour,ctx);
const run=s=>vm.runInContext(s,ctx),tick=()=>{const pending=[...timers.values()];timers.clear();pending.forEach(f=>f())};
run('tutorialReadyVersion=1;scheduleStudentTutorial()');node('notification-modal').display='flex';tick();assert(!node('student-tour').open);
node('notification-modal').display='none';node('welcome-overlay').display='flex';run('scheduleStudentTutorial()');tick();assert(!node('student-tour').open);
node('welcome-overlay').display='none';rect={top:765,bottom:820,left:10,right:380,width:370,height:55};run('scheduleStudentTutorial()');tick();assert(node('student-tour').open);assert.equal(node('tour-panel').dataset.place,'top');assert.equal(node('student-tour').dataset.spot,'true');
run('moveStudentTutorial(1)');assert.equal(node('tour-count').textContent,'2 de 9');run('moveStudentTutorial(-1)');assert.equal(node('tour-count').textContent,'1 de 9');
rect={top:30,bottom:80,left:300,right:380,width:80,height:50};run('moveStudentTutorial(1)');assert.equal(node('tour-panel').dataset.place,'bottom');
run('moveStudentTutorial(1)');assert.equal(node('tour-demo').hidden,false);assert.equal(node('student-tour').dataset.spot,'false');
run('closeStudentTutorial()');assert.equal(kv.get('benai:student-ui:student-a:tutorial'),JSON.stringify('mobile-2026-12'));
run('scheduleStudentTutorial()');tick();assert(!node('student-tour').open);
node('display-settings').open=true;run('openStudentTutorial()');assert(!node('display-settings').open);assert(node('student-tour').open);
for(let i=0;i<8;i++)run('moveStudentTutorial(1)');
assert.equal(node('tour-next').textContent,'Concluir');run('moveStudentTutorial(1)');assert(!node('student-tour').open);
env.currentData.noticeScope='student-b';run('scheduleStudentTutorial()');tick();assert(node('student-tour').open);run('closeStudentTutorial(false)');assert(!kv.has('benai:student-ui:student-b:tutorial'));
env.guideActiveIndex=0;run('scheduleStudentTutorial()');tick();assert(!node('student-tour').open);run('openStudentTutorial()');assert(node('student-tour').open);
env.currentData.noticeScope='student-c';run('closeStudentTutorial()');assert(!kv.has('benai:student-ui:student-c:tutorial'));assert.equal(post,0);
env.currentData=null;run('openStudentTutorial()');assert(!node('student-tour').open);
assert(html.includes('onclick="openStudentTutorial()"'));assert(html.includes('closeStudentTutorial(false);clearTimeout(tutorialAutoTimer);'));assert(html.includes('showNotificationModal = function(notices) {\n  closeStudentTutorial(false);'));assert(!/onclick=|oninput=|<input|<button|<a\s/.test(run('tutorialSteps.map(s=>s.demo).join("")')));
assert(html.includes('aria-labelledby="tour-title"'));assert(html.includes('prefers-reduced-motion:no-preference'));
if(fs.existsSync('Code.mc3r.gs')){const before=fs.readFileSync('Code.mc3r.gs','utf8');const strip=x=>x.replace(/function getStudentPage_\(\)\{return ("(?:[^"\\]|\\[\s\S])*");\}/,'STUDENT_HTML');assert.equal(strip(src),strip(before));}
console.log('PASS: tutorial startup after welcome/notice, real spotlight/fallback, forward/back, skip/persist/version isolation, manual reopen in workout, finish, scope change, no RPC; server comparison when baseline available.');
