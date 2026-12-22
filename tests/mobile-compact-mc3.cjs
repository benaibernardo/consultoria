const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const code=fs.readFileSync('Code.gs','utf8'),html=JSON.parse(code.match(/function getStudentPage_\(\)\{return ("(?:[^"\\]|\\[\s\S])*");\}/)[1]),js=html.split('<script>')[1].split('</script>')[0];
const slice=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b,js.indexOf(a)));
const els=new Map();
function node(key){
 if(!els.has(key)){
  const classes=new Set();
  els.set(key,{key,hidden:false,style:{},dataset:{},attributes:{},classList:{add:n=>classes.add(n),remove:n=>classes.delete(n),contains:n=>classes.has(n),toggle(n,v){if(v)classes.add(n);else classes.delete(n)}},scrollTop:0,scrollLeft:0,value:'',disabled:false,focus(){},setAttribute(k,v){this.attributes[k]=v},querySelector:node,querySelectorAll:()=>[]});
 }
 return els.get(key);
}
const root=node('root'),container=node('.container'),docScroll=node('docScroll'),header=node('.header');node('tab-1').classList.add('active');
const env={document:{documentElement:root,scrollingElement:docScroll,getElementById:node,querySelector:node},window:{},currentData:{blocks:[{name:'Treino A'}]},guideActiveIndex:0,matchMedia:()=>({matches:false}),updateHeaderHeight(){},studentLoadVersion:1,guideFinishIndex:null,pseData:Array.from({length:10},(_,i)=>({emoji:String(i+1),text:'esforço '+(i+1)})),guideEffort:v=>v+' · Esforço',guideCards:()=>[node('card-1'),node('card-2')],guideRead:()=>({}),guideBusy:new Set(),studentMessage(){},finishWorkout(){node('finish-modal').style.display='flex'},closeFinishModal(){node('finish-modal').style.display='none'},go(){},studentRpc:async req=>{posts.push(req.body);return {body:{status:'sucesso'}}},completeGuidedSession:i=>{finished.push(i);env.guideFinishIndex=null;container.inert=false}};
const posts=[],finished=[],ctx=vm.createContext(env);
vm.runInContext(slice('    function initHeaderScroll() {','    // Initialize header logic')+slice('let guideHeaderCompact=false;','function showGuidedProgress(')+slice('function renderSessionEffort(){','fetchNotifications = async function() {')+slice('finishWorkoutByIndex=function(index){','function completeGuidedSession(index){'),ctx);
const run=x=>vm.runInContext(x,ctx);
(async()=>{
 // Manual mode and persistent compact state; header never scrolls out of viewport.
 container.scrollTop=100;docScroll.scrollTop=80;run('syncGuidedProgressVisibility()');
 assert(root.classList.contains('guide-mode'));assert.equal(container.scrollTop,0);assert.equal(docScroll.scrollTop,0);assert.equal(node('guide-back').hidden,false);assert.equal(node('guide-header-toggle').hidden,false);
 run('toggleGuideHeader()');assert(root.classList.contains('guide-header-compact'));assert.equal(node('guide-mode-title').hidden,true);assert.equal(node('guide-progress').hidden,false);
 run('syncGuidedProgressVisibility()');assert(root.classList.contains('guide-header-compact'));
 run('toggleGuideHeader()');assert(!root.classList.contains('guide-header-compact'));assert.equal(node('guide-mode-title').hidden,false);
 env.guideActiveIndex=null;run('syncGuidedProgressVisibility()');assert(!root.classList.contains('guide-mode'));assert.equal(node('sName').hidden,false);assert.equal(node('guide-header-toggle').hidden,true);
 // Only the intended pane scrolls.
 const pane=node('tab-1');pane.scrollTop=100;pane.getBoundingClientRect=()=>({top:100,bottom:500,height:400});let scrolled;
 pane.scrollTo=o=>{scrolled=o};const target={closest:()=>pane,getBoundingClientRect:()=>({top:700,bottom:800,height:100})};env.target=target;run("scrollInsidePane(target,'center')");assert.equal(scrolled.top,550);assert.equal(container.scrollTop,0);
 // No modal when done; all records kept until feedback successfully sent.
 node('card-1').dataset.guided='one';node('card-2').dataset.guided='two';
 node('card-1').classList.add('done');node('card-2').classList.add('done');run('finishWorkoutByIndex(0)');
 assert.equal(node('congrats-overlay').style.display,'flex');assert.equal(node('finish-modal').style.display,'none');assert(container.inert);assert.equal(finished.length,0);
 await run('sendPostWorkoutFeedback()');assert.equal(posts.length,0);assert(node('session-feedback-status').textContent.includes('esforço'));
 run('selectSessionEffort()');assert.equal(node('session-effort-face').textContent,'5');
 await run('sendPostWorkoutFeedback()');assert.equal(posts.length,1);assert.equal(posts[0].mensagem,'Esforço do treino: 5/10');assert.deepEqual(finished,[0]);
 // Pendencies require confirmation, cancellation leaves session intact.
 node('congrats-overlay').style.display='none';node('card-2').classList.remove('done');run('finishWorkoutByIndex(0)');assert.equal(node('finish-modal').style.display,'flex');assert.equal(node('congrats-overlay').style.display,'none');
 run('confirmFinishWorkout()');assert.equal(node('session-finish-title').textContent,'Treino finalizado');
 run('cancelSessionFeedback()');assert.equal(env.guideFinishIndex,null);assert.equal(container.inert,false);assert.equal(finished.length,1);
 // On unconfirmed send data preserved.
 run('finishWorkoutByIndex(0)');run('confirmFinishWorkout()');run('selectSessionEffort()');node('feedback-treino-text').value='Teste';env.studentRpc=async()=>{throw Error('simulated')};await run('sendPostWorkoutFeedback()');assert.equal(node('feedback-treino-text').value,'Teste');assert(node('session-feedback-status').textContent.includes('não foi confirmado'));assert.equal(finished.length,1);
 assert(html.includes('min="75" max="120"'));assert(!html.includes('class="settings-caption"'));assert(html.includes('class="h-btn wa-btn"'));assert(!html.includes('wa-btn settings-row'));assert(html.includes('aria-label="Editar exercício concluído"'));assert(html.includes('background:var(--stage-progress)'));assert(!js.includes("headerEl.addEventListener('click'"));assert(js.includes('Math.floor(elapsed/15000)'));assert(js.includes("duration:300"));
 console.log('PASS MC.3: compact state and viewport, local scroll, finish direct/pendings, explicit PSE, error retention, stage colors, fade, controls and scale.');
})().catch(e=>{console.error(e);process.exit(1)});
