const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const code=fs.readFileSync('Code.gs','utf8'),html=JSON.parse(code.match(/function getStudentPage_\(\)\{return ("(?:[^"\\]|\\[\s\S])*");\}/)[1]),js=html.split('<script>')[1].split('</script>')[0];
const slice=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b,js.indexOf(a)));
const states=new Map(),exercises=new Map(),groups=new Map(),nodeMap=new Map(),posts=[],timers=[],messages=[];
function node(id){if(!nodeMap.has(id))nodeMap.set(id,{value:id.startsWith('effort-')?'5':'',dataset:{},style:{},classList:{add(){},remove(){},toggle(){}},querySelector(sel){return node(id+sel)},querySelectorAll(){return []},setAttribute(){},focus(){}});return nodeMap.get(id);}
const context=vm.createContext({guideRead:uid=>states.get(uid)||{},guideWrite:(uid,v)=>states.set(uid,v),guideExercises:exercises,guideGroups:groups,guideBusy:new Set(),guideCard:node,guideCards:()=>[{dataset:{guided:'a'}},{dataset:{guided:'b'}}],studentLoadVersion:1,currentData:{},guideActiveIndex:0,pseData:Array.from({length:10},()=>({emoji:'x',text:'Teste'})),guideTimerIcon:'timer',guideActionLabel:a=>a.text,guideHistoryLoad:()=> 'Série 1, 10 reps',guideSyncFeedback(){},syncGuideGroup(){},updateGuidedProgress(){},setGuidedCard(){},guidedAdvance(){},guidedFocus(){},showGuidedRecord(){},studentMessage:m=>messages.push(m),scrollInsidePane(){},openGuidedTimer:(...args)=>timers.push(args),document:{getElementById:node},studentRpc:async req=>{posts.push(req.body);return {body:{status:'sucesso'}}},crypto:require('crypto').webcrypto,matchMedia:()=>({matches:true}),setTimeout:fn=>fn(),renderExercise:()=>'<article></article>'});
vm.runInContext(slice('function guideSets(','function guideLastSets(')+slice('function guideEffort(','function guideSeriesInput(')+slice('function guideSeriesAction(','const guideC3Icons=')+slice('function guideGroupStep(','function guideSeriesField(')+slice('function guideCanRegister(','function guideSyncFeedback(')+slice('function guideToggleSeries(','restoreProgress=function(){'),context);
const run=s=>vm.runInContext(s,context);
(async()=>{
 exercises.set('a',{index:0,stage:'forca',item:{sets:'3',reps:'10',rest:'60s',postRest:'0',exerciseKey:'ex-a'}});
 assert.equal(run("guideSeriesAction(guideExercises.get('a').item,guideRead('a')).kind"),'rest');
 run("advanceGuidedSeries('a')");assert.deepEqual(Array.from(states.get('a').completedSets),[1]);assert.equal(timers.length,1);
 run("advanceGuidedSeries('a')");assert.deepEqual(Array.from(states.get('a').completedSets),[1,2]);assert.equal(timers.length,2);
 assert.equal(run("guideSeriesAction(guideExercises.get('a').item,guideRead('a')).kind"),'complete');
 await run("registerGuidedExercise('a')");assert.equal(posts.length,0);assert.equal(states.get('a').done,undefined);
 run("confirmGuidedEffort('a')");await run("registerGuidedExercise('a')");assert.equal(posts.length,1);assert.equal(posts[0].effort,5);assert(states.get('a').done);assert.deepEqual(Array.from(states.get('a').completedSets),[1,2,3]);
 const id=states.get('a').recordEvent;
 run("reopenGuidedExercise('a')");assert.equal(states.get('a').done,false);run("guideToggleSeries('a',2)");assert.equal(states.get('a').completedSets.length,2);run("confirmGuidedEffort('a')");await run("registerGuidedExercise('a')");assert.equal(posts[1].tipo,'corrigir_historico');assert.equal(posts[1].items[0].eventId,id);
 assert.equal(run("guideExecutionSeconds({sets:'3',reps:'30/25/20s'},2)"),25);
 assert.equal(run("guideExecutionSeconds({sets:'3',reps:'10/8/6'},2)"),0);
 assert.equal(run("guideExecutionSeconds({sets:'1',reps:'30s'},1)"),30);
 exercises.set('b',{index:0,stage:'forca',item:{sets:'1',reps:'30s',rest:'60s',exerciseKey:'ex-b'}});
 assert.equal(run("guideSeriesAction(guideExercises.get('b').item,guideRead('b')).kind"),'complete');
 // Two-member sequence keeps group transitions and final PSE.
 const g={members:['c','d'],last:'d',rounds:2};
 for(const uid of g.members){groups.set(uid,g);exercises.set(uid,{index:0,stage:'forca',item:{sets:'2',rest:'30s',exerciseKey:uid}});}
 run("advanceGuidedSeries('c')");assert.equal(run("guideGroupStep(guideGroups.get('d')).uid"),'d');
 run("advanceGuidedSeries('d')");assert.equal(timers.at(-1)[0],30);
 run("advanceGuidedSeries('c')");assert.equal(run("guideGroupStep(guideGroups.get('d')).kind"),'complete');
 run("confirmGuidedEffort('d')");await run("registerGuidedExercise('d')");assert.equal(posts.at(-1).tipo,'historico_grupo');assert.equal(posts.at(-1).items.length,2);
 console.log('PASS: normal 3-series, required PSE, single series, correction same event, timed prescriptions, bi-set final and rest.');
 // Server correction authorization + in-place row update and retry, no append.
 const server=code.slice(code.indexOf('function correctStudentHistory_'),code.indexOf('function studentMigrationRequest_'));
 const events=['12345678-abcd-1234-abcd-123456789abc','22345678-abcd-1234-abcd-123456789abc'];
 const items=[{_exerciseKey:'a'},{_exerciseKey:'b'}];let rows=[Array(10).fill('header'),['Student','date','Tr','Ex','old','5','old note','a@fake',events[0],'scope:a'],['Student','date','Tr','Ex','old','5','old note','a@fake',events[1],'scope:b']],writes=0,isGroup=false;
 const table={getDataRange:()=>({getValues:()=>rows}),getRange:(row,col,count,width)=>({setValues(values){assert.equal(col,5);assert.equal(width,3);for(let i=0;i<count;i++)rows[row-1+i].splice(col-1,width,...values[i]);writes++;}})};
 const sv=vm.createContext({studentExercise_:(student,key)=>{const item=items.find(i=>i._exerciseKey===key);if(!item)throw Error('exercise');return {item}},studentSequenceItems_:()=>isGroup?items:[],studentText_:(v,n)=>String(v??'').slice(0,n),studentLoadLimit_:()=>200,sheetText_:s=>s,table_:()=>table,workoutSequenceId:/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/,SpreadsheetApp:{flush(){}},jsonResponse_:v=>v});
 vm.runInContext(server,sv);const student={email:'a@fake',workout:{trainingScope:'scope'}},payload={items:[{exerciseKey:'a',eventId:events[0],cargaReps:'10 kg'}],effort:8,notas:'correção'};
 sv.correctStudentHistory_(student,payload);sv.correctStudentHistory_(student,payload);assert.equal(rows.length,3);assert.equal(rows[1][4],'10 kg');assert.equal(rows[1][5],'8');assert.equal(rows[1][6],'correção');assert.equal(rows[1][1],'date');
 assert.throws(()=>sv.correctStudentHistory_({...student,email:'b@fake'},payload));assert.throws(()=>sv.correctStudentHistory_({...student,workout:{trainingScope:'other'}},payload));assert.throws(()=>sv.correctStudentHistory_(student,{...payload,items:[{...payload.items[0],exerciseKey:'b'}]}));assert.equal(writes,2);
 isGroup=true;sv.correctStudentHistory_(student,{...payload,items:[payload.items[0],{exerciseKey:'b',eventId:events[1],cargaReps:'12 kg'}]});assert.equal(rows[1][5],'');assert.equal(rows[2][5],'8');assert.equal(rows.length,3);
 assert.throws(()=>sv.correctStudentHistory_(student,{...payload,items:[payload.items[0]]}));console.log('PASS: server updates existing rows, repeat no duplicate, isolation, scope, identity and group validation.');
 // Timer pause mechanics with a controlled clock and fake DOM.
 let now=0;const timer=vm.createContext({Date:{now:()=>now},timeLeft:0,guideTimerMode:'',guideTimerDeadline:0,guideTimerStart:0,guideTimerAfterClose:null,closeTimer(){},addTime(){},document:{getElementById:node},updateTimerDisplay(){},speak(){},matchMedia:()=>({matches:false}),setInterval(){return 1},timerInterval:null});
 vm.runInContext(slice('const guideOriginalClose=','function startSeriesExecution('),timer);
 vm.runInContext("openGuidedTimer(60,'descanso')",timer);now=10000;vm.runInContext('updateGuidedTimer();toggleGuidedPause()',timer);assert.equal(timer.timeLeft,50);now=30000;vm.runInContext('updateGuidedTimer()',timer);assert.equal(timer.timeLeft,50);vm.runInContext('addTime(10);toggleGuidedPause()',timer);now=40000;vm.runInContext('updateGuidedTimer()',timer);assert.equal(timer.timeLeft,50);assert.equal(node('timer-tip').hidden,false);vm.runInContext("openGuidedTimer(30,'execução')",timer);assert.equal(node('timer-tip').hidden,true);console.log('PASS: timer pause/resume, adjustment, tips only during rest.');
 assert(html.includes('min="75" max="120"'));assert(!html.includes('title="Expandir Tudo"'));assert(html.includes('id="unit-dialog"'));assert(html.includes('.guide-mode .nav{display:none!important}'));assert(!html.includes('· valores em cinza são referências'));console.log('PASS: static visual requirements.');
})().catch(err=>{console.error(err);process.exit(1)});
