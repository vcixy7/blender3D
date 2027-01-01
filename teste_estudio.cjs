/* Run from the course root with Node.js. Document stubs exercise rendering and
   event handlers without making network requests or writing real student data. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{},nodes=new Map(),handlers={},buttons=[];
function element(){
 return {dataset:{},value:'',classList:{add:noop,toggle:noop},setAttribute(k,v){this[k]=v},scrollIntoView:noop,addEventListener:noop,
 querySelectorAll(sel){return sel==='[data-testid]'?buttons:buttons.filter(b=>sel==='[data-testid="'+b.dataset.testid+'"]')},
 close(){this.open=false},showModal(){this.open=true},focus:noop};
}
for(let i=0;i<3;i++)for(let j=0;j<3;j++)buttons.push({...element(),dataset:{testid:String(i),grade:String(j)}});
const querySelector=k=>{if(!nodes.has(k))nodes.set(k,element());return nodes.get(k)};
const localStorage={setItem(k,v){this[k]=v},getItem(k){return this[k]??null}};
const context=vm.createContext({window:{scrollTo:noop,addEventListener:noop},console,buttons,assert,handlers,fs,noop,localStorage,location:{protocol:'file:',hash:'#estudio'},document:{querySelector,querySelectorAll:()=>[],addEventListener:(type,fn)=>(handlers[type]??=[]).push(fn)},setTimeout:noop,clearTimeout:noop});
const code=['teclas.js','projetos.js','estudio.js','visual.js','casos.js','producao.js','leitura-local.js','atelier.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/^init\(\).catch.*$/m,'');
vm.runInContext(code+'\n('+run.toString()+')()',context).catch(e=>{console.error(e);process.exitCode=1});
async function run(){
 const old={version:1,step:{56:1},fav:{70:true},notes:{110:'minhas notas'},test:{},done:{13:1000},due:{13:2000}};
 localStorage.setItem(key,JSON.stringify(old));await init();
 assert.equal(JSON.stringify(localCourse),JSON.stringify(JSON.parse(fs.readFileSync('curso.json','utf8'))));
 assert.equal(JSON.stringify(await loadMeshes()),JSON.stringify(JSON.parse(fs.readFileSync('media/academia/malhas.json','utf8'))));
 assert.equal(S.notes[110],'minhas notas');assert.equal(studioCounts().join(','),'0,0,0,0');
 assert.equal(projects.length,18);
 const inspect=()=>{
   assert(!main.innerHTML.match(/undefined|\[object Object\]|NaN/));
   for(const m of main.innerHTML.matchAll(/(?:src|href)="((?:media|files)\/[^"?#]+)/g))assert(fs.existsSync(m[1]),m[1]);
 };
 assert.equal(productionCases.length,31);assert.equal(labData.length,6);
 const originalQuery=main.querySelectorAll;
 const picks=[0,1].map(n=>({dataset:{try:n},classList:{toggle:noop},setAttribute:noop}));
 const fields=['before','after','newCase'].map(log=>({dataset:{log}}));
 main.querySelectorAll=sel=>sel==='[data-try]'?picks:fields;
 location.hash='#producao';render();inspect();
 for(let i=86;i<117;i++){
   location.hash='#producao/'+i;render();inspect();
   const item=productionCases[i-86];
   assert(main.innerHTML.includes(item.title));
   picks[1-item.correct].onclick();assert.equal($('#diagnosis').className,'hint');
   picks[item.correct].onclick();assert.equal($('#diagnosis').className,'success');
   for(const el of fields){el.value='<teste> '+i;el.oninput()}
   S=readNotebook(JSON.parse(localStorage[key]));assert(prodReady(S.cases[i]));
   render();assert(!main.innerHTML.includes('<teste>'));assert(main.innerHTML.includes('&lt;teste&gt;'));
 }
 assert.equal(Object.keys(S.cases).length,31);
 assert.equal(L.flatMap(l=>l.steps).filter(st=>st.visual).length,108);
 assert.equal(L.flatMap(l=>l.steps).filter(st=>st.checkpoint).length,73);
 main.querySelectorAll=originalQuery;
 location.hash='#estudio';render();
 console.log('OK — integração com 108 vistas, 73 cenas, 31 casos, 6 laboratórios e histórico de hipóteses.');
 for(let j=0;j<routes.length;j++){
  $('#route').onchange({target:{value:j}});inspect();
  assert.equal((main.innerHTML.match(/class="card"/g)||[]).length,routes[j][1].length);
 }
 const project=i=>{location.hash='#estudio/'+i;render();inspect()};
 const enter=(k,v)=>$('#st-form').oninput({target:{dataset:{key:k},value:v}});
 const submit=()=>{assert.equal($('#st-submit').disabled,false);$('#st-form').onsubmit({preventDefault:noop});inspect()};
 const fill=(version,score)=>{
   enter('source',version);enter('time','90 min / 100 min');enter('why','Peso e escala "<x>"');assert($('#st-submit').disabled);
   textKeys.forEach((k,j)=>{buttons[j*3+(j===1?score:2)].onclick();enter(k,'teste '+j)});
 };
 for(let i=0;i<18;i++){
  project(i);
  const p=projects[i];assert(!main.innerHTML.includes(p.change));assert($('#st-submit').disabled);
  for(const t of p.tests)assert(L[t.lesson]&&t.check&&t.drill);
  if(i===0){
   $('#benchA').value='2';$('#benchB').value='1';$('#benchCheck').onclick();assert($('#benchResult').textContent.includes('correto'));
   $('#benchB').value='2';$('#benchCheck').onclick();assert(!$('#benchResult').textContent.includes('correto'));
  }
  fill('v1.blend',i%2);submit();assert.equal(studioPhase(projectAt(i)),0);assert(!main.innerHTML.includes(p.change));
  assert(!main.innerHTML.includes('<x>'));
  fill('v1.blend',2);submit();assert.equal(studioPhase(projectAt(i)),1);
  assert(main.innerHTML.includes(p.change));assert(!main.innerHTML.includes(p.transfer));
  fill('v1.blend',2);assert($('#st-submit').disabled);enter('source','v2.blend');submit();
  assert(main.innerHTML.includes(p.transfer));assert.equal(studioPhase(projectAt(i)),2);
  fill('v3.blend',2);submit();assert.equal(studioPhase(projectAt(i)),3);assert(latest(projectAt(i),2).early);
  assert(studioReviewPrompt(i).includes('v3.blend'));
  enter('review','Comentário externo');enter('response','Resposta');assert($('#st-submit').disabled);enter('recheck','Reteste');submit();
  assert.equal(studioPhase(projectAt(i)),4);assert(studioText(i).includes('Comentário externo'));
  const snap=JSON.stringify(S);S=readNotebook(JSON.parse(snap));assert.equal(studioPhase(projectAt(i)),4);assert.equal(projectAt(i).log.length,5);
 }
 assert.equal(studioCounts().join(','),'18,18,18,18');
 assert.equal(monthTasks.length,18);
 const now=Date.now;const t=latest(projectAt(2),2).at;
 assert.equal(monthWhen(projectAt(2)),t+30*day);
 Date.now=()=>t+31*day;notes();
 assert(main.innerHTML.includes(monthTasks[2]));
 const review=(msg,pass)=>{
  $('#later').oninput({target:{id:'later2',value:msg}});
  $('#later').onclick({target:{closest:()=>({dataset:{month:'2',pass}})}});
  S=readNotebook(JSON.parse(JSON.stringify(S)));
 };
 review('treino com orientação','0');
 assert.equal(monthWhen(projectAt(2)),t+32*day);
 Date.now=()=>t+32*day+100;notes();review('nova cena aberta','1');
 assert.equal(monthWhen(projectAt(2)),0);
 assert(studioText(2).includes('nova cena aberta'));
 assert.equal(projectAt(2).reviews.length,2);
 Date.now=now;
 project(0);$('#again').onclick();assert.equal(studioPhase(projectAt(0)),0);fill('v1.blend',2);submit();S=readNotebook(JSON.parse(JSON.stringify(S)));
 assert.equal(studioPhase(projectAt(0)),1);assert.equal(projectAt(0).log.length,6);
 assert.equal(studioCounts().join(','),'18,17,17,17');assert.equal(S.notes[110],'minhas notas');
 assert.equal(studioPhase(safeStudio({0:{log:[{ok:true,phase:3,at:4}]}})[0]),0);
 assert(studioAllText().includes('Reteste'));assert(studioNotebook().includes(projects[17].title));
 const click=(act,v)=>handlers.click[0]({target:{closest:k=>k==='a'?null:{dataset:{act,val:String(v)}}}});
 S=blank();recallMode=true;where='aula';let n=0;
 for(const l of L){idx=l.id;for(let j=0;j<l.steps.length;j++){
   gotoStep(j);inspect();assert(main.innerHTML.includes('Treino de memória'));
   click('drill',2);n++;
 }}
 assert.equal(n,523);S=readNotebook(JSON.parse(localStorage[key]));assert.equal(Object.keys(S.drills).length,n);
 location.hash='#caderno';render();inspect();assert(!recallMode);
 click('repeatDrill','116-7');render();assert(recallMode&&main.innerHTML.includes('Treino de memória'));assert.equal(S.step[116],7);
 click('recall',0);assert(!recallMode);
 console.log('OK — 18 projetos, 54 testes, 5 percursos, ciclos, crítica, histórico, retestes de 30 dias, memória em 523 passos, backup v1 e dados locais.');
}
