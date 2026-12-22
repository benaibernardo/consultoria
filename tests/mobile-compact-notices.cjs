const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const code=fs.readFileSync('Code.gs','utf8');
const html=JSON.parse(code.match(/function getStudentPage_\(\)\{return ("(?:[^"\\]|\\[\s\S])*");\}/)[1]);
const script=html.split('<script>')[1].split('</script>')[0];
const source=script.slice(script.indexOf('const displayMemory='),script.indexOf('let studentAccess='));
const logic=script.slice(script.indexOf('fetchNotifications = async function()'),script.indexOf('function studentHistoryLoads'));
const kv=new Map(),elements=new Map(),radio=[{value:'compact'},{value:'comfortable'}];
function elem(id){if(!elements.has(id))elements.set(id,{style:{},value:'',textContent:'',children:[],append(...nodes){this.children.push(...nodes)},replaceChildren(){this.children=[]}});return elements.get(id);}
let notices=[{data:'2026-12-20',tipo:'global',mensagem:'Aviso A'}];
const env={currentData:{noticeScope:'a'},studentLoadVersion:1,currentNotifHash:'',studentStore:{scope:'workout-a',getItem:k=>kv.get('legacy:'+k)||null,removeItem:k=>kv.delete('legacy:'+k)},
localStorage:{getItem:k=>kv.get(k)??null,setItem:(k,v)=>kv.set(k,v)},document:{documentElement:{style:{},dataset:{}},getElementById:elem,querySelectorAll:()=>radio,createElement:()=>({style:{}})},updateHeaderHeight(){},closeStudentTutorial(){},scheduleStudentTutorial(){},studentRpc:async()=>({body:notices})};
const context=vm.createContext(env);vm.runInContext(source+logic,context);
(async()=>{
 await env.fetchNotifications();assert.equal(elem('notification-content').children[1].textContent,'Aviso A');
 env.closeNotificationModal();await env.fetchNotifications();assert.equal(elem('notification-modal').style.display,'none');
 // A new training delivery must not show the same notice.
 env.studentStore.scope='workout-b';await env.fetchNotifications();assert.equal(elem('notification-modal').style.display,'none');
 notices.push({data:'2026-12-22',tipo:'global',mensagem:'Aviso B'});
 await env.fetchNotifications();assert.equal(elem('notification-content').children.length,2);assert.equal(elem('notification-content').children[1].textContent,'Aviso B');
 env.closeNotificationModal();
 // New user must see all their own notices.
 env.currentData.noticeScope='b';await env.fetchNotifications();assert.equal(elem('notification-content').children.length,4);env.closeNotificationModal();
 // Prior acknowledged list migrates without reopening.
 env.currentData.noticeScope='c';kv.set('legacy:last_notif_hash',JSON.stringify(notices));await env.fetchNotifications();assert.equal(elem('notification-modal').style.display,'none');
 assert(!kv.has('legacy:last_notif_hash'));
 // Preferences input validation and persistence.
 vm.runInContext("applyDisplayPreferences({scale:115,density:'comfortable'});uiWrite('display',{scale:115,density:'comfortable'},displayMemory)",context);
 assert.equal(env.document.documentElement.style.fontSize,'115%');assert.equal(env.document.documentElement.dataset.density,'comfortable');
 assert.equal(vm.runInContext("uiRead('display',displayMemory).scale",context),115);
 env.currentData.noticeScope='d';assert.equal(vm.runInContext("uiRead('display',displayMemory)",context),null);
 vm.runInContext("applyDisplayPreferences({scale:500,density:'bad'})",context);assert.equal(env.document.documentElement.style.fontSize,'75%');assert.equal(env.document.documentElement.dataset.density,'compact');
 // Storage denied: memory prevents duplicate popups on same page.
 env.localStorage.setItem=()=>{throw Error('denied')};env.localStorage.getItem=()=>{throw Error('denied')};
 await env.fetchNotifications();env.closeNotificationModal();await env.fetchNotifications();assert.equal(elem('notification-modal').style.display,'none');
 assert(html.includes('min="1" max="10"'));assert(!html.includes('user-scalable=no'));assert(!html.includes('[data-series-action="complete"]::before'));assert(html.includes('aria-label="Treino"'));assert(html.includes('aria-label="Histórico"'));
 console.log('PASS: 5 aviso scenarios, 3 preferences checks, static PSE/nav/zoom/check icon assertions.');
})().catch(e=>{console.error(e);process.exit(1)});
