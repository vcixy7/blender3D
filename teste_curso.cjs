const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const nodes=new Map(), noop=()=>{};
function element(){
 return {style:{},value:'',classList:{add:noop,toggle:noop},setAttribute(k,v){this[k]=v},scrollIntoView:noop,addEventListener:noop,querySelectorAll(){return[]},close(){this.open=false},showModal(){this.open=true},focus:noop};
}
function querySelector(k){if(!nodes.has(k))nodes.set(k,element());return nodes.get(k)}
const localStorage={setItem(k,v){this[k]=v},getItem(k){return this[k]??null}};
const data=JSON.parse(fs.readFileSync('curso.json')),meshes=JSON.parse(fs.readFileSync('media/academia/malhas.json'));
const frames=[],handlers={};
const context=vm.createContext({console,window:{scrollTo:noop,addEventListener:noop},handlers,document:{querySelector,addEventListener:(k,f)=>(handlers[k]??=[]).push(f),querySelectorAll:()=>[]},location:{hash:''},localStorage,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:f=>frames.push(f),fetch:async p=>({ok:true,json:async()=>p==='curso.json'?data:meshes}),assert,fs,meshes,data,frames,noop});
const code=['teclas.js','projetos.js','estudio.js','visual.js','casos.js','producao.js','atelier.js'].map(p=>fs.readFileSync(p,'utf8')).join('\n').replace(/^init\(\).catch.*$/m,'');
vm.runInContext(code+'\n('+suite.toString()+')()',context).catch(e=>{console.error(e);process.exitCode=1});
async function suite(){
 const old={...blank(),last:85,step:{85:1},fav:{12:true},notes:{85:'lembrar do perfil'},test:{12:[true,true,true]},done:{12:551},due:{12:991},practice:{0:{checked:[true],ratings:[1,2],note:'brilho',done:false}},quiz:['5 de 5 acertos']};
 localStorage.setItem(key,JSON.stringify(old));await init();
 assert.equal(S.last,85);assert.equal(S.practice[0].note,'brilho');assert.equal(S.done[12],551);
 assert.equal(readNotebook({...old,step:{85:500},last:900}).last,null);
 assert.equal(readNotebook({...old,step:{85:500}}).step[85],undefined);
 assert.throws(()=>readNotebook({...old,notes:'a'}));
 localStorage.setItem(key,'{quebrado');await init();save();
 assert(Object.keys(localStorage).some(k=>k.includes('.recuperacao.')&&localStorage[k]==='{quebrado'));
 S=readNotebook(old);
 const click=(act,v,view=0,tab='stage')=>handlers.click[0]({target:{closest:k=>k==='a'?null:{dataset:{act,val:String(v),view:String(view),tab}}}});
 idx=0;where='aula';gotoStep(5);assert(main.innerHTML.includes('caixas_v001.blend'));
 const wrap=$('#firstBuild');wrap.querySelector=()=>({focus:noop});
 for(let stage=0;stage<3;stage++)for(let view=0;view<3;view++){
  click('boxes',stage,view,'view');
  assert(wrap.innerHTML.includes(boxStages[stage].title));
  const svg=boxProjection(boxStages[stage].centers,view);
  assert(wrap.innerHTML.includes(svg));
  for(const match of svg.matchAll(/<polygon points="([^"]+)"/g))
   for(const point of match[1].split(' ')){
    const [x,y]=point.split(',').map(Number);assert(x>=0&&x<=320&&y>=0&&y<=240)
   }
 }
 click('nextBox',1);assert(wrap.innerHTML.includes('Faça uma fileira'));
 for(const [value,expected] of [[0,'Zero'],[2,'Com +2'],[-2,'Isso!']]){
 click('boxAnswer',value);assert($('#boxResult').textContent.startsWith(expected))}
 idx=2;gotoStep(5);assert(main.innerHTML.includes('Conferir o resultado depois de tentar'));assert(!main.innerHTML.includes('caixas_v001.blend'));
 console.log('9 esquemas, 3 respostas e desafio do banco OK');
 
 let count=0,views=0,refs=new Set();
 function inspect(){
  for(const m of main.innerHTML.matchAll(/(?:src|href|data-val)="((?:media|files)\/[^"?#]+)/g)){
   assert(fs.existsSync(m[1]),m[1]);refs.add(m[1]);
  }
  assert(!main.innerHTML.includes('[object Object]'));assert(!main.innerHTML.includes('undefined'));
 }
 for(let page of ['inicio','aulas','caderno','biblioteca','atalhos','constructor','aula/999']){
  location.hash='#'+page;render();inspect()
 }
 for(let i=0;i<M.length;i++){location.hash='#aulas/'+i;render();inspect();assert($('#catalog').innerHTML.includes('mod'+i))}
 for(let l of L){
  where='aula';idx=l.id;
  for(let j=0;j<=l.steps.length;j++){
   gotoStep(j);inspect();assert.equal(JSON.parse(localStorage[key]).step[idx],j);
   if(j===l.steps.length){assert(main.innerHTML.includes('Agora, sem copiar'));continue}
   count++;
   const bench=lessonBench(idx,j);
   if(bench!==undefined){assert(main.innerHTML.includes('meshCanvas'));views++;continue}
   if(idx<20){
    const st=l.steps[j],id=idx+'-'+j;
    assert(main.innerHTML.includes(st.checkpoint)&&main.innerHTML.includes('id="drillHelp"'));
    assert(main.innerHTML.includes('atelie_inspecao.py'));
    click('drill',1);assert.equal(S.drills[id].state,1);assert($('#drillHelp').open);
    click('drill',2);assert.equal(readNotebook(JSON.parse(localStorage[key])).drills[id].state,2);
    click('drill',0);assert(!(id in S.drills));
    click('drill',1);assert(drillQueue().includes('data-val="'+id+'"'));
    const q=idx;click('repeatDrill',id);assert(recallMode);recallMode=false;assert.equal(location.hash,'#aula/'+q);
   }
   assert(main.innerHTML.includes(l.steps[j].image||l.image));
   for(const match of main.innerHTML.matchAll(/data-act="refStep" data-val="(\d+)"/g)){
    const q=Number(match[1]);changeReference({parentElement:{querySelectorAll:()=>[]}},q);
    assert($('#refView').innerHTML.includes(l.steps[q].image||l.image));if(idx<20)assert($('#refView').innerHTML.includes(l.steps[q].checkpoint));assert.equal(S.step[idx],j)
   }
  }
 }
 assert.equal(Object.keys(S.drills).length,73);
 const legacy=JSON.parse(JSON.stringify(old));delete legacy.drills;assert.equal(Object.keys(readNotebook(legacy).drills).length,0);
 assert.equal(count,523);assert.equal(views,9);assert.equal(S.notes[85],old.notes[85]);
 where='praticas';for(idx=-1;idx<W.length;idx++){$('#pair').value=idx<0?'capa':W[idx].view;practice();inspect();if(idx>=0)assert.equal((main.innerHTML.match(/data-phase="/g)||[]).length,W[idx].steps.length)}
 const c=$('#meshCanvas'),model=$('#modelChoice'),ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,closePath:noop,fill:noop,stroke:noop};
 Object.assign(c,{getContext:()=>ctx,width:900,height:480,isConnected:true});model.value=meshCases[0][0];
 academy();inspect();await loadMeshes();await Promise.resolve();
 function flush(){while(frames.length)frames.shift()()}
 for(const [name] of meshCases){
  model.value=name;model.onchange();flush();
  const expected=meshes[name].control;
  assert($('#meshStats').textContent.startsWith(expected.v.length+' vértices'));
  $('#meshAfter').onclick();flush();
  if(!meshes[name].surface)assert.equal($('#meshStats').textContent,'8 vértices · 12 arestas · 6 faces');
  else assert($('#meshStats').textContent.startsWith(meshes[name].surface.v.length+' vértices'));
  c.onkeydown({key:'ArrowLeft',preventDefault:noop});flush();
  $('#meshBefore').onclick();flush();assert($('#meshStats').textContent.endsWith(expected.f.length+' faces'));
 }
 assert.equal(JSON.stringify(meshes),JSON.stringify(JSON.parse(fs.readFileSync('media/academia/malhas.json'))));
 console.log({lessons:L.length,modules:M.length,count,views,practices:W.length,files:refs.size,backups:'OK',mesh:meshCases.length})
}
