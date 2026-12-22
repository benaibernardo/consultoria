const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('Code.gs','utf8'),html=JSON.parse(src.match(/function getStudentPage_\(\)\{return ("(?:[^"\\]|\\[\s\S])*");\}/)[1]),js=html.split('<script>')[1].split('</script>')[0];
const persistence=js.slice(js.indexOf('const displayMemory='),js.indexOf('function applyDisplayPreferences('));
const tour=js.slice(js.indexOf('const PRACTICE_CSS='),js.length);
const nodes=new Map(),kv=new Map(),timeouts=new Map(),intervals=new Map();let sequence=0,rpc=0;
function node(id){if(!nodes.has(id))nodes.set(id,{open:false,display:'none',dataset:{},style:{setProperty(){}},classList:{contains:()=>true},addEventListener(){},querySelector:()=>node('generic'),closest:()=>node('generic'),scrollIntoView(){},focus(){},showModal(){this.open=true},close(){this.open=false},value:75,innerHTML:'',textContent:''});return nodes.get(id)}
const root={getElementById:node,querySelector:()=>node('generic')};
const env={currentData:{noticeScope:'student-a'},studentLoadVersion:1,guideActiveIndex:null,
 localStorage:{getItem:k=>kv.get(k)??null,setItem:(k,v)=>kv.set(k,v)},
 document:{documentElement:{dataset:{theme:'light',density:'compact'}},getElementById:node},
 getComputedStyle:e=>({display:e.display}),setTimeout:f=>{timeouts.set(++sequence,f);return sequence},clearTimeout:id=>timeouts.delete(id),
 setInterval:f=>{intervals.set(++sequence,f);return sequence},clearInterval:id=>intervals.delete(id),
 root,guideHistoryIcon:'history',guideTimerIcon:'timer',guideStageIcons:{mobilidade:'M',ativacao:'A',forca:'F',desaceleracao:'D'},pseData:Array.from({length:10},(_,i)=>({emoji:'🙂',text:'Esforço '+(i+1)})),
 studentRpc(){rpc++;throw Error('unexpected RPC')}};
const ctx=vm.createContext(env);vm.runInContext(persistence+tour,ctx);
const run=s=>vm.runInContext(s,ctx),tick=()=>{const pending=[...timeouts.values()];timeouts.clear();pending.forEach(f=>f())},timerTick=()=>[...intervals.values()].forEach(f=>f()),action=(a,k)=>run('practiceAction('+JSON.stringify(a)+','+JSON.stringify(k??'')+')'),step=()=>run('tutorialStep');
run('mountPractice=function(){tutorialRoot=root}');
run('tutorialReadyVersion=1;scheduleStudentTutorial()');node('notification-modal').display='flex';tick();assert(!node('student-tour').open);
node('notification-modal').display='none';node('welcome-overlay').display='flex';run('scheduleStudentTutorial()');tick();assert(!node('student-tour').open);
node('welcome-overlay').display='none';run('scheduleStudentTutorial()');tick();assert(node('student-tour').open);
assert.equal(step(),0);assert.match(node('practice-frame').innerHTML,/Histórico/);
action('history');assert.equal(step(),1);action('train');action('settings');assert.equal(step(),3);
action('larger');assert.equal(run('practiceState.scale'),80);action('voice');action('theme');assert.equal(run('practiceState.theme'),'dark');assert.equal(env.document.documentElement.dataset.theme,'light');assert.equal(node('display-scale').value,75);
action('settings-done');action('start');assert.equal(step(),5);assert.match(node('practice-frame').innerHTML,/Mobilidade de ombros/);
action('execution');assert.equal(intervals.size,1);timerTick();action('pause-time');const remain=run('practiceState.timer.remaining');timerTick();assert.equal(run('practiceState.timer.remaining'),remain);action('pause-time');for(let i=0;i<5;i++)timerTick();assert.equal(step(),6);assert.equal(intervals.size,0);
action('next-exercise');assert.equal(step(),6);action('effort','0');action('next-exercise');assert.equal(step(),7);
action('next-exercise');assert.equal(step(),7);
run("practiceInput({target:{dataset:{input:'field',key:'1-1-execution'},value:'12'}})");action('effort','1');action('next-exercise');assert.equal(step(),8);
action('rest');assert.equal(step(),8);
run("practiceState.fields['2-1-execution']='10';practiceState.fields['2-1-load']='12'");action('rest');assert.equal(intervals.size,1);action('end-time');assert.equal(step(),9);assert.equal(intervals.size,0);
run("practiceState.fields['2-2-execution']='10';practiceState.fields['2-2-load']='12'");action('effort','2');action('next-exercise');assert.equal(step(),10);assert.match(run('practiceBody()'),/Concluído/);action('edit');assert.match(run('practiceBody()'),/Salvar correções/);
run("practiceState.fields['2-2-load']='14'");action('correct');assert.equal(step(),11);action('effort','3');action('next-exercise');assert.equal(step(),11);action('execution');action('end-time');action('next-exercise');assert.equal(step(),12);
action('finish');assert.equal(step(),13);action('send');assert(node('student-tour').open);action('effort','4');action('send');assert(!node('student-tour').open);
assert.equal(kv.get('benai:student-ui:student-a:tutorial'),JSON.stringify('mobile-pratico-2026-12'));assert.equal(kv.size,1);assert.equal(rpc,0);
run('scheduleStudentTutorial()');tick();assert(!node('student-tour').open);node('display-settings').open=true;run('openStudentTutorial()');assert(!node('display-settings').open);assert(node('student-tour').open);assert.equal(step(),0);action('history');action('back');assert.equal(step(),0);action('skip');assert(!node('student-tour').open);
env.currentData.noticeScope='student-b';run('scheduleStudentTutorial()');tick();assert(node('student-tour').open);run('tutorialStep=5;practiceStartTimer("execution");closeStudentTutorial(false)');assert.equal(intervals.size,0);assert(!kv.has('benai:student-ui:student-b:tutorial'));
env.guideActiveIndex=0;run('scheduleStudentTutorial()');tick();assert(!node('student-tour').open);run('openStudentTutorial()');assert(node('student-tour').open);env.currentData.noticeScope='student-c';run('closeStudentTutorial()');assert(!kv.has('benai:student-ui:student-c:tutorial'));assert.equal(rpc,0);
assert(html.includes('attachShadow({mode:\'open\'})'));assert(html.includes('onclick="openStudentTutorial()"'));assert(html.includes('closeStudentTutorial(false);clearTimeout(tutorialAutoTimer);'));assert(html.includes('showNotificationModal = function(notices) {\n  closeStudentTutorial(false);'));
assert(!/studentRpc\(|guideWrite\(|studentStore\.|sendPostWorkoutFeedback\(|setDisplayPreferences\(/.test(tour));
if(fs.existsSync('Code.mc3r.gs')){const before=fs.readFileSync('Code.mc3r.gs','utf8');const strip=x=>x.replace(/function getStudentPage_\(\)\{return ("(?:[^"\\]|\\[\s\S])*");\}/,'STUDENT_HTML');assert.equal(strip(src),strip(before));}
console.log('PASS: 14 guided steps, practice settings, isolated data, timer pause/resume and cleanup, required series and effort, correction, cooldown, finalization, notice priority, repeat/skip, per-student revision, no RPC.');
