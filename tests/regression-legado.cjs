// Run from the test branch: node tests/regression-legado.cjs [Code.gs]
// No real Apps Script, Sheets, credentials, or network access. Browser and integration tests remain separate.
const fs=require('node:fs');
async function runRegression(source){
 const page=JSON.parse(source.split("\n").find(x=>x.startsWith("function getStudentPage_(){return ")).slice("function getStudentPage_(){return ".length,-2));
 const cut=(t,a,b)=>{const i=t.indexOf(a),j=t.indexOf(b,i+a.length);if(i<0||j<0)throw Error(a);return t.slice(i,j)};
 const line=(t,a)=>t.split("\n").find(x=>x.startsWith(a));
 const tests=[],check=(name,ok)=>tests.push({name,ok:!!ok});
 new Function(source);[...page.matchAll(/<script>([\s\S]*?)<\/script>/gi)].forEach(x=>new Function(x[1]));
 check("Sintaxe GAS e cliente",true);
 const historyCode=[line(source,"const WORKOUT_STAGES_="),line(source,"function validExerciseKey_("),cut(source,"function workoutExercises_(","const workoutSequenceSizes="),cut(source,"function studentLoadLimit_(","function sheetText_("),line(source,"function readSheetText_("),cut(source,"function historyTimestamp_(","function studentWorkout_(")].join("\n");
 const hist=new Function(historyCode+"return {historyReference_,historyTimestamp_};")();
 const key="ex-11111111-1111-4111-8111-111111111111",email="aluna@example.test",scope="ficticio",base={email,deliveryId:"atual",workout:{trainingScope:scope,blocks:[{name:"Treino A",items:[{name:"Remada baixa",_exerciseKey:key,method:"Normal"}]}]}};
 const row=(time,load,id=scope+":"+key,e=email,block="Treino A",name="Remada baixa")=>["Fictícia",time,block,name,load,"5","",e,"id",id];
 const ref=(rows,student=base)=>hist.historyReference_(student,rows).get(key);
 const newer="2026-12-16T12:00:00Z",older="2026-12-10T12:00:00Z";
 check("Histórico mais recente independente da ordem",ref([row(newer,"17 kg"),row(older,"15 kg")])?.value==="17 kg");
 check("Carga anterior legada por nome e bloco",ref([row("10/12/2026 às 09:00","15 kg","")])?.source==="legado");
 check("Legado posicional",ref([row(older,"15 kg","0-forca-0")])?.value==="15 kg");
 check("Outro aluno bloqueado",!ref([row(newer,"99 kg",scope+":"+key,"outra@example.test")]));
 check("Outro escopo bloqueado",!ref([row(newer,"99 kg","outro:"+key)]));
 check("ID estável errado não usa nome",!ref([row(newer,"99 kg",scope+":ex-22222222-2222-4222-8222-222222222222")]));
 check("Exercício divergente bloqueado",!ref([row(newer,"99 kg",scope+":"+key,email,"Treino A","Supino")]));
 check("Bloco legado divergente bloqueado",!ref([row(newer,"99 kg","",email,"Treino B")]));
 check("Entrega arquivada não usa legado sem escopo",!ref([row(newer,"99 kg","")],{...base,deliveryId:"arquivo"}));
 check("Carga vazia e data inválida não substituem anterior",ref([row(older,"15 kg"),row(newer,""),row("sem data","99 kg")])?.value==="15 kg");
 check("Data brasileira inválida rejeitada",Number.isNaN(hist.historyTimestamp_("31/02/2026")));
 const h=new Function("function workoutDropCount(item){return Number(item.dropCount)||1;}\n"+cut(page,"function workoutHistorySeries(","function workoutHistoryEffort(")+cut(page,"function guideLastSets(","function guideReferenceLabel(")+cut(page,"function guideMethodFields(","function guideSeriesMethodMarkup(")+"return guidePriorPlaceholder;")();
 const placeholder=(raw,key,unit,expected,method="Normal",n=1)=>h({lastLoad:raw,method},n,key,unit)===expected;
 const load="S1: 12 reps · 15,5 kg | S2: 10 reps · 17 kg";
 for(const [name,raw,k,u,expected,m,n] of [
  ["Reps",load,"execution","reps","12"],["Decimal",load,"load","kg","15,5"],["Série 2",load,"load","kg","17","Normal",2],["Série ausente",load,"load","kg","–","Normal",3],["Unidade incompatível",load,"execution","s","–"],["Tempo","S1: Tempo: 30 s","execution","s","30"],["Tempo não vira carga","S1: Tempo: 30 s","load","s","–"],["Carga em segundos","S1: Carga: 20 s","load","s","20"],["Segundos ambíguos","S1: 30 s","execution","s","–"],["Sem unidade","15 / 12","load","kg","–"],["Zero","S1: 0 kg","load","kg","0"],["Duplicado","S1: 15 kg · 17 kg","load","kg","–"],["Série duplicada","S1: 15 kg | S1: 17 kg","load","kg","–"],["Drop-set","S1: Drop 1 · carga: 15 kg (−5 kg)","drop1","kg","15","Drop-set"],["Back-off","S1: Redução · reps: 12 reps · Carga reduzida: 15 kg (−5 kg)","back","kg","15","Back-off"],["Rest-Pause","S1: Reps. iniciais: 10 reps · Reps. após pausa: 4 reps","after","reps","4","Rest-Pause"]
 ])check("Placeholder: "+name,placeholder(raw,k,u,expected,m,n));
 check("Histórico não é valor atual",page.includes('placeholder="${escapeStudentHtml(guidePriorPlaceholder(guideExercises.get(uid).item,n,key,unit))}"')&&page.includes('value="${escapeStudentHtml(entry[key])}"'));
 const logic=cut(page,"function guideSets(","function guideLastSets(")+cut(page,"function guideSeriesAction(","const guideC3Icons=")+cut(page,"function guideGroupStep(","function guideSeriesField(")+cut(page,"function guideCanRegister(","function guideSyncFeedback(")+cut(page,"function guideToggleSeries(","function saveGuidedFields(")+cut(page,"async function registerGuidedExercise(","restoreProgress=function()");
 const harness=new Function("size","sets","rest","post","initial","fail",`const members=['a','b','c'].slice(0,size),last=members.at(-1),guideExercises=new Map(members.map(u=>[u,{index:0,item:{sets:String(sets),rest:String(rest),postRest:String(u===last?post:0),exerciseKey:u}}])),guideGroups=new Map(),guideBusy=new Set();let state=Object.fromEntries(members.map(u=>[u,initial?.[u]||{}])),timers=[],feedback=[],focus=[],rpc=[];const group={members,last,rounds:sets};if(size>1)members.forEach(u=>guideGroups.set(u,group));const guideRead=u=>state[u],guideWrite=(u,v)=>state[u]=v,button={dataset:{},innerHTML:'',setAttribute(){}},row={classList:{toggle(){}},querySelector:()=>button},panel={querySelector:()=>button},card={classList:{add(){}},querySelector:s=>s.startsWith('[data-series=')?row:s==='.guide-feedback'?panel:button,querySelectorAll:()=>[]};const guideCard=()=>card,guideActionLabel=a=>a.text,updateGuidedProgress=()=>{},guideSyncFeedback=()=>{},showGuidedRecord=u=>feedback.push(u),openGuidedTimer=(s,m,after)=>timers.push({s,m,after}),guidedFocus=u=>focus.push(u),guidedAdvance=u=>focus.push('advance:'+u),syncGuideGroup=()=>{},studentLoadVersion=1,currentData={},saveGuidedFields=()=>{},guideHistoryLoad=()=>'',crypto={randomUUID:()=> 'ficticio'},studentMessage=()=>{},setGuidedCard=()=>{},studentRpc=async q=>{rpc.push(q);return {body:{status:fail?'erro':'sucesso'}}};\n`+logic+`\nreturn {toggle:guideToggleSeries,advance:advanceGuidedSeries,register:registerGuidedExercise,can:guideCanRegister,read:guideRead,step:()=>guideGroupStep(group),timers,feedback,focus,members,last,rpc};`);
 let x=harness(1,2,60,30,{},false);
 check("Registro bloqueado antes de concluir séries",!x.can("a"));x.toggle("a",1);check("Descanso manual intermediário",x.timers.length===1&&x.timers[0].s===60);x.toggle("a",2);check("Última série sem timer antecipado",x.timers.length===1&&x.can("a"));x.toggle("a",2);check("Desmarcar não inicia timer",x.timers.length===1&&!x.can("a"));x.toggle("a",2);await x.register("a");check("Pós-exercício começa integral após confirmar",x.timers.length===2&&x.timers[1].s===30&&x.read("a").done);x.timers[1].after();check("Avanço após descanso",x.focus.includes("advance:a"));
 x=harness(1,1,45,0,{},false);x.advance("a");await x.register("a");check("Série única sem descanso prescrito",x.timers.length===0&&x.read("a").done);
 x=harness(1,1,45,30,{},true);x.advance("a");await x.register("a");check("Falha preserva payload sem abrir descanso",x.timers.length===0&&!x.read("a").done&&!!x.read("a").payload);const payload=x.read("a").payload;await x.register("a");check("Retry usa payload idêntico",x.rpc.length===2&&x.rpc[1].body===payload);
 for(const n of [2,3]){x=harness(n,2,45,30,{},false);x.advance(x.last);check("Grupo "+n+": ordem protegida",!x.read(x.last).completedSets);for(let i=0;i<n;i++){x.advance(x.members[i]);if(i<n-1)check("Grupo "+n+": sem pausa no movimento "+i,x.timers.length===0);}check("Grupo "+n+": pausa após rodada",x.timers.length===1&&x.timers[0].s===45&&!x.can(x.last));for(const u of x.members)x.advance(u);check("Grupo "+n+": registra somente após última rodada",x.timers.length===1&&x.can(x.last)&&x.members.slice(0,-1).every(u=>!x.can(u)));await x.register(x.last);check("Grupo "+n+": pós-sequência 30s",x.timers.length===2&&x.timers[1].s===30&&x.rpc[0].body.tipo==="historico_grupo"&&x.rpc[0].body.items.length===n);}
 check("Sem cronômetro inline",!page.includes('class="guide-record-rest"'));
 const offer=new Function(cut(source,"function renewalCardCheckout_(","function renewalOffer_(")+"return renewalCardCheckout_;")();
 const props=v=>({getProperty:k=>Object.hasOwn(v,k)?v[k]:null}),flags={RENEWAL_ENABLED:"yes",RENEWAL_CARD_CHECKOUT_ENABLED:"yes"},w={modalidade:"mensal"};
 check("Cartão mensal e trimestral com valores aprovados",offer(w,false,props(flags),false).plans.map(x=>x.value).join(",")==="150,417");
 check("Ensaio não entrega links reais",offer(w,false,props(flags),true).plans.every(x=>!x.url));
 check("Assinante cartão não recebe oferta",offer(w,true,props(flags),false)===null);
 check("Avulso não recebe assinatura",offer({modalidade:"avulso"},false,props(flags),false)===null);
 check("Checkout desativado por padrão",offer(w,false,props({}),false)===null);
 check("URL inválida bloqueada",offer(w,false,props({...flags,RENEWAL_MENSAL_ASAAS_URL:"https://asaas.com.invalid/c/TESTE"}),false).plans.length===1);
 const ui=new Function(`const el=()=>({children:[],hidden:true,textContent:'',append(...x){this.children.push(...x)},replaceChildren(){this.children=[]},addEventListener(k,f){this[k]=f}});const document={createElement:el};const checkout=el(),checkoutPlans=el(),checkoutNote=el(),guideC3Icons={card:'icon'};\n`+cut(page,"  function clearCheckout(){","  const note = byId('renewal-note');")+`\nreturn {showCheckout,checkout,checkoutPlans};`)();
 const mockOffer={plans:[{id:"mensal",value:150,url:"https://asaas.com/c/FICTICIO_M"},{id:"trimestral",value:417,url:"https://asaas.com/c/FICTICIO_T"}]},status={modalidade:"mensal",card:false,informed:false,cardCheckout:mockOffer};
 check("Cartões de pagamento renderizados",ui.showCheckout(status)&&ui.checkoutPlans.children.length===2);const quarter=ui.checkoutPlans.children[1];check("Equivalente mensal R$139",quarter.children[1].textContent.replace(/\s/g,"").includes("R$139,00/mês"));check("Economia R$33",quarter.children[2].textContent.replace(/\s/g,"").includes("R$33,00"));check("Link direto por plano",ui.checkoutPlans.children.every((row,i)=>row.children.at(-1).href===mockOffer.plans[i].url));check("Aviso pendente oculta cartão",!ui.showCheckout({...status,informed:true}));
 const rows=cut(source,"function rows_(name){","function validExerciseKey_(");
 const safeRows=rows.slice(0,rows.indexOf("\n}")+2);
 const data=[["id","date"],["a",new Date("2026-12-16T12:00:00Z")],["",0],["b",0,9]];let reads=0;const sheets=new Function("data","count",`const schemas_=()=>({T:['id','date']});const book_=()=>({getSheetByName:()=>({getDataRange:()=>({getValues(){count();return data}})})});\n`+safeRows+"\nreturn rows_('T');");
 const output=sheets(data,()=>reads++);check("Planilha: leitura única e serialização",reads===1&&output.length===2&&output[0][1]==="2026-12-16T12:00:00.000Z"&&output[1][2]===9);
 let rejected=false;try{sheets([["bad","date"]],()=>{})}catch(e){rejected=e.message.includes("Cabeçalho")}check("Planilha: schema inválido rejeitado",rejected);
 check("Duas fontes WOFF2 incorporadas",[...page.matchAll(/data:font\/woff2;base64,/g)].length===2&&!page.includes("data:font/ttf"));
 check("Interface menor que v15 sanitizada",page.length<535307);
 check("Destinação de planilha permanece sanitizada",source.includes('const id = "";'));
 return tests;
}
runRegression(fs.readFileSync(process.argv[2]||'Code.gs','utf8')).then(tests=>{for(const t of tests)console.log((t.ok?'PASS':'FAIL')+' '+t.name);console.log(tests.filter(t=>t.ok).length+'/'+tests.length+' verificações');if(tests.some(t=>!t.ok))process.exitCode=1;}).catch(e=>{console.error(e.message);process.exitCode=1;});
