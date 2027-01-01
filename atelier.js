'use strict';
const $=sel=>document.querySelector(sel),main=$('main'),dlg=$('dialog'),key='atelie-diep.v1',day=86400000;
const icons={estudio:'M3 6h18v14H3zM8 6V3h8v3M3 11h18M10 11v3h4v-3',academia:'M2 9l10-5 10 5-10 5-10-5M6 11v6q6 5 12 0v-6',praticas:'M12 2 2 7l10 5 10-5-10-5ZM2 7v10l10 5 10-5V7M12 12v10',inicio:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',aulas:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',atalhos:'M2 5h20v14H2zM6 9h.4m3.6 0h.4m3.6 0h.4m3.6 0h.4M6 12h.4m3.6 0h.4m3.6 0h.4m3.6 0h.4M9 15h6',biblioteca:'M3 4v16M7 3v17m4-15v15m4-16 6 15',caderno:'M6 3h14v18H6zM3 7h5m-5 5h5m-5 5h5m3-10h5m-5 4h4',busca:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',play:'M6 3 20 12 6 21Z',video:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4Z',save:'M6 3h12v18l-6-4-6 4Z',check:'M4 12l5 5L20 6',download:'M12 3v12m-6-5 6 6 6-6M4 16v5h16v-5',zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6m-3-3v6',time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 7v5l3 2'};
const ico=(name,n=18,fill=false)=>`<svg width="${n}" height="${n}" aria-hidden="true" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const norm=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const rich=t=>esc(String(t).replace(/^\d+ • /,'').replaceAll(' > ',' › ').replace('Na aba Materiais','Em Materiais da aula')).replace(/\b(?:(?:Ctrl|Alt|Shift)\+)+(?:[A-Z0-9]|Espaço|Tab|Enter|Home|RMB|LMB|MMB)|\b(?:F[1-9][0-2]?|Tab|Esc|Enter|Space|Espaço|Shift|Ctrl|Home|Numpad [0-9])\b/g,v=>`<kbd>${v}</kbd>`);
const num=n=>String(n).padStart(2,'0'),bar=(a,b)=>`<div class="bar"><div style="width:${a*100/b}%"></div></div>`;
const act=(label,action,cls='',val='')=>`<button class="${cls}" data-act="${action}" data-val="${esc(val)}">${label}</button>`;
const link=(label,url,cls='')=>`<a class="${cls}" href="${esc(url)}">${label}</a>`;
const dl=(url,title,cls='btn small')=>`<a class="${cls}" href="${esc(url)}" download>${ico('download')} ${esc(title)}</a>`;
const tabLink=(url,label)=>`<a class="btn small" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const cover=i=>i>=12?`<div class="cover" aria-hidden="true" style="background-image:url(${group(i)[0].image});background-position:center;background-size:cover"><span>${num(i+1)}</span></div>`:`<div class="cover" aria-hidden="true" style="background-image:url(media/covers${Math.floor(i/4)+1}.webp);background-position:${i%2?'100%':'0'} ${i%4>=2?'100%':'0'}"><span>${num(i+1)}</span></div>`;
const heading=(k,h,p)=>`<div class="list"><div class="tagline">${k}</div><h1>${h}</h1><p>${p}</p></div>`;
let protectNotebook=false;
let L,M,R,S,W,where='',idx=-1,quiz,timeout,local=true;
const blank=()=>({version:1,last:null,step:{},fav:{},notes:{},test:{},done:{},practice:{},studio:{},cases:{},route:0,due:{},drills:{},quiz:[]});
const group=n=>L.filter(l=>l.mod===n),total=ls=>ls.filter(l=>S.done[l.id]).length;
const progress=()=>`<div class="progress"><span>${total(L)} de ${L.length} aulas</span>${bar(total(L),L.length)}<strong>${Math.round(total(L)*100/L.length)}%</strong></div>`;
const notice=t=>{$('#toast').textContent=t;clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').textContent='',3500)};
function save(){try{
 if(protectNotebook){
  const previous=localStorage.getItem(key);
  if(previous!==null)localStorage.setItem(key+'.recuperacao.'+Date.now(),previous);
  protectNotebook=false;
 }
 localStorage.setItem(key,JSON.stringify(S));local=true}catch{local=false;notice('Seu navegador bloqueou o salvamento. Faça um backup no Caderno.');}}
function pop(title,html,large=false){$('#dt').textContent=title;$('#db').innerHTML=html;dlg.classList.toggle('large',large);if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.onclose=()=>{$('#db').innerHTML=''};
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const labels={inicio:'Início',aulas:'Aulas',praticas:'Práticas',estudio:'Estúdio',atalhos:'Atalhos',biblioteca:'Biblioteca',academia:'Academia',caderno:'Caderno'};
function render(){
 releaseLocal();
 if(dlg.open)dlg.close();
 let [page='inicio',arg]=location.hash.slice(1).split('/');where=(page==='aula'||Object.prototype.hasOwnProperty.call(labels,page))?page:'inicio';idx=/^\d+$/.test(arg)?Number(arg):-1;
 if(page==='producao')where='producao';
 if(where==='aula'&&!L[idx])where='aulas';
 if(where!=='aula')recallMode=false;
 $('nav').innerHTML=Object.entries(labels).map(([k,v])=>link(ico(k)+' '+v,'#'+k,(where==='aula'?'aulas':where)===k?'active':'')).join('');
 $('#tools').innerHTML=`<button id="find" data-act="search" aria-label="Buscar no curso">${ico('busca')}<span>Buscar</span><kbd>Ctrl K</kbd></button><button id="avatar" data-act="perfil" aria-label="Rotina de estudo">3D</button>`;
 document.title=(where==='producao'?'Laboratórios de produção':where==='aula'?L[idx].title:labels[where])+' • Ateliê 3D';
 window.scrollTo(0,0);
 ({inicio:home,producao:productionPage,aulas:lessons,aula:study,praticas:practice,estudio:studioProject,atalhos:keys,biblioteca:library,academia:academy,caderno:notes})[where]();
}
function resume(){if(S.last===null)return 0;if(!S.done[S.last])return S.last;return (L.find(l=>l.id>S.last&&!S.done[l.id])||L.find(l=>!S.done[l.id]))?.id??S.last}
function home(){
 main.innerHTML=`<section class="hero"><div class="tagline">Formação em Blender</div><h1>Do primeiro cubo<br>à cena final</h1><p>Modele objetos, dê vida a personagens e dirija um curta de suspense no universo da DIEP.</p><div class="row">${link(ico('play',16,true)+(S.last===null?'Começar curso':total(L)===L.length?'Revisar curso':'Continuar curso'),'#aula/'+resume(),'btn primary')}${act(ico('video',20)+'Ver prévia','movie','','media/demo.mp4')}</div></section>
 ${productionBanner()}${projectBanner()}
 <a class="callout" href="#academia"><img loading="lazy" alt="" src="media/academia/suporte.webp"><img loading="lazy" alt="" src="media/pratica/cena.webp"><div class="grow"><strong>Academia · formação ampliada</strong><span>Primeira semana, 31 aulas avançadas, pesquisa, laboratório 3D e glossário</span></div><b>Ver plano</b></a>
 <a class="callout" href="#praticas"><img loading="lazy" alt="" src="media/pratica/gesso.webp"><img loading="lazy" alt="" src="media/pratica/cor.webp"><div class="grow"><strong>Práticas de estúdio</strong><span>13 projetos · Da Lia da capa à pele realista, veículos e criaturas</span></div><b>Abrir práticas</b></a>
 ${vizHome()}
 <div class="spread section"><h2>Trilha de aprendizado</h2>${progress()}</div><div class="grid">${M.map((m,i)=>{let a=group(i);return link(cover(i)+`<div class="in"><h3>${m.name}</h3><div class="meta">${ico('aulas',16)} ${a.length} aulas <i></i> ${m.level}</div>${bar(total(a),a.length)}</div>`,'#aulas/'+i,'card')}).join('')}</div>`
}
function entry(l){return link(`<span class="mono ${S.done[l.id]?'done':''}">${S.done[l.id]?ico('check',17):num(l.id+1)}</span><span class="grow">${esc(l.title)}</span>${S.fav[l.id]?ico('save',16,true):''}<small>${l.mins} min</small>`,'#aula/'+l.id,'entry '+(where==='aula'&&idx===l.id?'current':''))}
const choose=(id,items,label)=>`<select aria-label="${label}" id="${id}">${items.map((t,i)=>`<option value="${i?t:''}">${t}</option>`).join('')}</select>`;
const search=(ph='Buscar aula ou técnica')=>`<input id="filter" type="search" placeholder="${ph}" aria-label="${ph}">`;
const empty='<p class="box">Nada encontrado. Tente outra palavra ou remova um filtro.</p>';
const findL=(q,l)=>norm([l.title,M[l.mod].name,l.goal,...l.steps.flatMap(s=>[s.heading,s.do,s.check,s.alt,s.exercise,s.fix])].join(' ')).includes(norm(q));
function lessons(){
 main.innerHTML=`<div class="column"><div class="spread">${heading('Formação em Blender','Todas as aulas','Estude no seu ritmo. O tempo indicado cobre a primeira prática de cada aula.')}${progress()}</div><div class="row filters">${search()}${choose('filter2',['Todas as aulas','Em andamento','Concluídas','Salvas'],'Progresso')}</div><div class="stack" id="catalog"></div></div>`;
 function update(init=false){let q=$('#filter').value,f=$('#filter2').value;
 $('#catalog').innerHTML=M.map((m,i)=>{let a=group(i),ls=a.filter(l=>findL(q,l)&&(!f||({'Em andamento':l.id in S.step&&!S.done[l.id],'Concluídas':S.done[l.id],'Salvas':S.fav[l.id]})[f]));if(!ls.length)return '';
 return `<details class="box" id="mod${i}" ${(init&&i===(M[idx]?idx:L[resume()].mod))||q||f?'open':''}><summary>${cover(i)}<div class="grow"><h3>${num(i+1)} · ${m.name}</h3><div class="meta">${m.level} <i></i> ${total(a)} de ${a.length} concluídas</div></div></summary><div class="inner list"><p>${m.goal}</p><div class="sub">Entrega do módulo · ${m.test}</div>${ls.map(entry).join('')}</div></details>`}).join('')||empty}
 update(true);$('#filter').oninput=$('#filter2').onchange=()=>update();
 if(M[idx])$('#mod'+idx).scrollIntoView({block:'start'});
}
const mapTips=['O menu File contém New, Open, Save As e a lista Open Recent. Em Edit › Preferences › Keymap escolha Blender para usar os atalhos do curso.','A vista 3D é a área de trabalho. Deixe o ponteiro aqui antes de usar G, R, S ou Tab. Para orbitar, arraste com o botão do meio.','O Outliner lista todos os objetos. Clique na linha Cube para selecionar. F2 muda o nome. O olho controla a visibilidade na vista.','Properties é a coluna de abas. Procure a chave inglesa para modificadores, a esfera vermelha para materiais ou a câmera para as configurações de render.','A Timeline controla o tempo. Clique na régua para mudar o quadro. Espaço reproduz e pausa no mapa de teclas padrão.','Na vista 3D, pressione N. Abra Item para digitar Location (posição), Rotation (giro), Scale (escala) e Dimensions (medidas). N fecha o painel.'];
function mapHTML(){return `<div class="list"><small>Mapa da interface · Selecione uma área para descobrir sua função.</small><div class="map">${['File · Edit','Vista 3D','Outliner','Properties','Timeline','N · Item'].map((t,i)=>act(t,'map',['wide','view on','','prop','wide',''][i],i)).join('')}</div><p class="sub" id="explain">${mapTips[1]}</p></div>`}
function ref(n){let r=R[n-1];return `<a class="ref box" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer"><div class="meta"><b>${esc(r.type)}</b> · ${esc(r.lang)} · ${esc(r.price)}</div><strong>${esc(r.title)}</strong><div class="sub">${esc(r.author)} · ${esc(r.topic)}</div><p>${esc(r.use)}</p></a>`}
const reviewLabels=['Fiz o exercício e conferi o resultado.','Tentei uma variação sem seguir a receita.','Sei explicar uma falha e como corrigi-la.'];
const files=['01_Mercado_Lua','02_Ritmo_24_12_8','03_Cotovelo_AB','04_Pano_e_colisao','05_Cotovelo_driver','06_Banco','07_Cadeira','08_Mesa','09_Porta','10_Caixa','Lia_Mercado_Lua','Vigia','11_Palpebra_AB',"Lia_Retrato", "Estudo_Pele", "Mare_GT","17_Diagnostico_malha"];
const fileNames=['Mercado Lua','Ritmo em 24, 12 e 8','Cotovelo A/B','Pano e colisão','Cotovelo com driver','Banco','Cadeira','Mesa','Porta','Caixa','Lia','O Vigia','Pálpebra A/B',"Lia da capa • busto", "Estudo de pele", "Cupê Maré GT","Bancada de diagnóstico"];
const fileInfo=['Estudo de ambiente e câmera.','Compare a distância entre as poses.','Compare os pesos na dobra do braço.','Volte ao início antes de simular o tecido.','Observe a curva de contração do braço.','Meça o assento e os apoios.','Confira o encosto e as travessas.','Compare o tampo e os reforços.','Reproduza o giro da folha.','Inspecione a construção da caixa.','Boneca low-poly articulada por objetos e Empties, sem rig facial nem pele contínua.','Sete ossos para tronco, pescoço e braços. As pernas, o manto e os dedos são rígidos.','Dois olhos em 48 quadros. Compare a passagem linear com a chave de correção do arco.',"Novo busto facetado. Olhar e virada em 72 quadros, sem rig completo.", "Duas máscaras, pigmento UV incorporado e controles de pele.", "Exterior do cupê, rodas e luz de estúdio. Sem interior nem rig.","Comparação de suporte e três defeitos intencionais para diagnosticar."];
const stills=['loja.webp','ritmo.webp','braco.webp','pano.webp','braco.webp','props/banco.webp','props/cadeira.webp','props/mesa.webp','props/porta.webp','props/caixa.webp','lia/lia-corpo.jpg','vigia/vigia-capa.jpg','olho15.webp',"pratica/cena.webp", "pratica/pele.webp", "pratica/gt4.webp","academia/suporte.webp"];
const videos=['demo1','demo2','demo3','demo4','demo5','','','','porta','','lia/lia','vigia/vigia','olho',"pratica/virada", "", "", ""];
const fileId=f=>files.findIndex(x=>f==='files/'+x+'.blend');
function fileLink(f){let i=fileId(f);return `<div class="list">${dl(f,fileNames[i]+' · .blend')}<small>${fileInfo[i]}</small></div>`}
const notesField=l=>`<div class="list"><label for="note"><strong>Notas desta aula</strong></label><textarea id="note" placeholder="Qual foi o erro? Como você o corrigiu? O que vai tentar amanhã?">${esc(S.notes[l.id])}</textarea><small id="saved">${local?'Salvo neste navegador':'Salvamento local indisponível'}</small></div>`;
function stepReference(lesson,p){
 const step=lesson.steps[p],img=step.image||lesson.image;
 const options=[[p-1,'Anterior'],[p,'Neste passo'],[lesson.steps.length-1,'Fim da aula']];
 const unique=new Set([img]);
 const choices=options.filter(([q,label])=>{
  if(label==='Neste passo')return true;
  const src=lesson.steps[q]?.image;
  if(!src||unique.has(src))return false;
  unique.add(src);return true;
 });
 return `<section class="stepReference list">
 ${choices.length>1?`<div class="row" role="group" aria-label="Comparar referências">${choices.map(([q,label])=>`<button class="small" data-act="refStep" data-val="${q}" aria-pressed="${p===q}">${label}</button>`).join('')}</div>`:''}
 <div class="list" id="refView" aria-live="polite">${referenceImage(lesson,p)}</div>
 ${act('Comparar com minha captura','compareStep','small plain')}</section>`;
}
function referenceImage(lesson,q){
 const step=lesson.steps[q],img=step.image||lesson.image;
 const caption=step.checkpoint?'Blender · Aula '+num(lesson.id+1)+' · Passo '+(q+1)+' · '+step.heading:step.image?'Apoio visual · Passo '+(q+1)+' · '+(step.heading||lesson.title):'Referência geral da aula · '+lesson.title;
 return `<small>${esc(caption)}</small><button class="art" data-act="zoom" data-val="${esc(img)}" aria-label="Ampliar referência"><img alt="${esc(caption)}" src="${esc(img)}"><span>${ico('zoom')}</span></button>${step.checkpoint?dl(step.checkpoint,'Baixar passo '+(q+1)+' · .blend'):''}
 ${step.extraView?'<details class="tip"><summary>Outra vista deste estudo</summary><div class="list">'+vizPic(step.extraView,step.legend)+'<small>'+esc(step.legend)+'</small></div></details>':step.visual?'<small>'+esc(step.visual)+' · '+esc(step.legend)+'</small>':''}`;
}
function changeReference(button,q){
 const lesson=L[idx];
 if(!lesson?.steps[q])return;
 button.parentElement.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
 $('#refView').innerHTML=referenceImage(lesson,q);
}
function compareCapture(){
 const ref=$('#refView img');
 pop('Compare com sua captura',`<div class="stack"><small>Escolha uma imagem de até 20 MB. Ela fica só nesta janela. Tente reproduzir o mesmo ângulo da referência.</small>
 <label for="stepShot">Sua captura do Blender</label><input id="stepShot" type="file" accept="image/png,image/jpeg,image/webp">
 <div class="shotPair"><div><strong>${esc(ref.alt)}</strong><img src="${esc(ref.src)}" alt="Referência do curso"></div><div><strong>Minha captura</strong><img id="shotPreview" hidden alt="Seu exercício"><p id="shotStatus" role="status">Aguardando imagem</p></div></div></div>`,true);
 const input=$('#stepShot'),preview=$('#shotPreview'),status=$('#shotStatus');
 let generation=0;
 input.onchange=async()=>{
  const file=input.files[0],id=++generation;
  preview.hidden=true;preview.removeAttribute('src');
  if(!file||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>20*1024*1024){
   status.textContent='Selecione um PNG, JPEG ou WebP de até 20 MB.';return;
  }
  const src=URL.createObjectURL(file);
  status.textContent='Abrindo imagem…';
  try{
   preview.src=src;await preview.decode();
   if(id===generation&&preview.isConnected){preview.hidden=false;status.textContent=''}
  }catch{if(id===generation)status.textContent='Imagem inválida. Exporte a captura novamente.'}
  finally{URL.revokeObjectURL(src)}
 };
}

// Projeções das caixas de 2 m. Cada par representa X e Z do centro, em metros.
const boxStages=[
 {title:'Apoie a primeira caixa',centers:[[0,1]],keys:['G','Z','1','Enter'],
  action:'Abra cubo_v001.blend. Use Ctrl+Shift+S e salve como caixas_v001.blend. Em Object Mode, selecione o cubo de 2 m. Com o ponteiro sobre a vista 3D, pressione uma tecla por vez para subir 1 m.',
  check:'A base toca a grade. O centro fica a 1 m do chão, metade da altura.',
  help:'Abra N › Item. Em Location, deixe X e Y em 0 e Z em 1. Confira se Dimensions mostra 2 m nos três eixos.'},
 {title:'Faça uma fileira',centers:[[0,1],[2,1]],keys:['Shift+D','X','2','Enter'],
  action:'Com a primeira caixa selecionada, duplique e desloque a cópia 2 m para a direita no eixo X. Mantenha a cópia selecionada.',
  check:'Duas caixas lado a lado, sem fresta. Os centros ficam a uma largura de distância.',
  help:'Se apertou Esc após duplicar, a cópia pode estar sobre a original. Conte os cubos no Outliner. Com dois cubos, selecione a cópia e ajuste Location para X 2, Y 0, Z 1. Com um só, use Object › Duplicate Objects antes de ajustar.'},
 {title:'Empilhe a terceira caixa',centers:[[0,1],[2,1],[2,3]],keys:['Shift+D','Z','2','Enter'],
  action:'Duplique a caixa da direita e suba a nova cópia 2 m no eixo Z. Orbite para conferir os encaixes. Salve com Ctrl+S.',
  check:'Três cubos formam um degrau. O topo fica a 4 m do chão. Na vista de cima aparecem só dois quadrados, pois um cubo encobre o outro.',
  help:'O valor 2 é o deslocamento. O centro da cópia sobe de 1 para 3 m. Para corrigir pelo painel N › Item, use Location X 2, Y 0, Z 3. Salve novamente.'}
];
function boxProjection(centers,view){
 const project=([x,y,z])=>view===1?[120+x*40,200-z*40]:view===2?[120+x*40,120-y*40]:[122+38*x-21*y,208-12*x-12*y-38*z];
 const pts=points=>points.map(p=>project(p).join(',')).join(' ');
 const line=(a,b)=>`<polyline points="${pts([a,b])}" fill="none" stroke="#353e46"/>`;
 const grid=view===1?line([-4,0,0],[6,0,0]):Array.from({length:11},(_,i)=>i-4).map(i=>line([-4,i,0],[6,i,0])+line([i,-4,0],[i,4,0])).join('');
 const boxes=centers.map(([x,z],i)=>{
  const colors=i===centers.length-1?['#ffb375','#b9552a','#ff873e']:['#b1d7cf','#41726f','#649e96'];
  const faces=[[[x-1,-1,z+1],[x+1,-1,z+1],[x+1,1,z+1],[x-1,1,z+1]],
   [[x-1,-1,z-1],[x-1,1,z-1],[x-1,1,z+1],[x-1,-1,z+1]],
   [[x-1,-1,z-1],[x+1,-1,z-1],[x+1,-1,z+1],[x-1,-1,z+1]]];
  return faces.map((f,j)=>view===0||(view===1?j===2:j===0)?`<polygon points="${pts(f)}" fill="${colors[j]}" stroke="#151c21" stroke-width="1.6" stroke-linejoin="round"/>`:'').join('');
 });
 // Na vista oblíqua a caixa à esquerda está mais próxima.
 if(view===0)boxes.reverse();
 return `<svg viewBox="0 0 320 240" role="img" aria-label="Esquema de ${centers.length} caixa(s), ${['vista oblíqua','vista frontal','vista superior'][view]}" style="width:100%;max-width:340px;margin:auto;background:#10151b;border-radius:12px">${grid}${boxes.join('')}</svg>`;
}
function boxLesson(stage=0,view=0){
 const s=boxStages[stage];
 return `<div class="list">
 <div class="row" role="group" aria-label="Etapas das caixas">${boxStages.map((a,i)=>`<button class="small ${stage===i?'selected':''}" aria-pressed="${stage===i}" data-act="boxes" data-tab="stage" data-val="${i}" data-view="${view}">${['Apoiar','Duplicar','Empilhar'][i]}</button>`).join('')}</div>
 <h3>${s.title}</h3><p>${rich(s.action)}</p>
 <div class="row">${s.keys.map(k=>'<kbd>'+k+'</kbd>').join(' → ')}</div>
 ${boxProjection(s.centers,view)}
 <div class="row" role="group" aria-label="Vista do esquema">${['Em 3D','Frente','Topo'].map((label,i)=>`<button class="small ${view===i?'selected':''}" aria-pressed="${view===i}" data-act="boxes" data-tab="view" data-val="${stage}" data-view="${i}">${label}</button>`).join('')}</div>
 <small>Esquema em metros · A caixa em laranja é a selecionada. No Blender, procure o contorno laranja.</small>
 <div class="success"><strong>Confira no Blender</strong>${s.check}</div>
 <details class="tip"><summary>Como corrigir pelo painel?</summary><p>${rich(s.help)}</p></details>
 ${stage<2?act('Avançar · '+boxStages[stage+1].title,'nextBox','',stage+1):
 `<h3>Agora inverta o degrau</h3><p>Sem duplicar, mova a caixa superior para cima da esquerda. Qual é o deslocamento em X?</p>
 <div class="row">${[-2,0,2].map(x=>act(x+' m','boxAnswer','small',x)).join('')}</div><p role="status" id="boxResult"></p>
 <details class="tip"><summary>Conferir depois de tentar</summary><p>Use <kbd>G</kbd> → <kbd>X</kbd> → <kbd>-</kbd> → <kbd>2</kbd> → <kbd>Enter</kbd>. Em Location, confira X 0, Y 0 e Z 3. Salve uma cópia como caixas_v002.blend. Para a aula 2, volte ao cubo_v001.blend.</p>${boxProjection([[0,1],[2,1],[0,3]],1)}</details>`}
 </div>`;
}
function firstBuild(){
 return `<details class="box" open><summary>Caixas do Mercado Lua · opcional · +5 min</summary>
 <div class="inner stack"><p>Monte o estoque da loja da Lia com três cubos. O exercício usa uma cópia e o mapa de teclas padrão do Blender.</p>
 <div id="firstBuild" tabindex="-1">${boxLesson()}</div></div></details>`;
}
function delivery(l){
 const goal=`<div class="success"><strong>Critério de entrega</strong>${rich(l.test)}</div>`;
 return l.id===0?goal:`<details class="tip"><summary>Conferir o resultado depois de tentar</summary>${goal}</details>`;
}

// A tentativa é independente da conclusão da aula e pode ser desfeita.
function drillStatus(id){
 const entry=S.drills[id];
 if(!entry)return 'Marque como foi para agendar uma revisão no Caderno.';
 const date=new Date(entry.due).toLocaleDateString('pt-BR');
 return (entry.state===1?'Repetir com apoio':'Refazer sem guia')+' · '+date+' '+act('Desfazer registro','drill','small plain',0);
}
function drillHTML(l,j){
 const st=l.steps[j];
 return `<section class="box list"><h3>Tente no Blender</h3><p>${rich(st.exercise)}</p>
 <details class="tip" id="drillHelp"><summary>Conferir e corrigir</summary><p>${rich(st.fix)}</p>
 <p>Faça o ajuste, feche a orientação e repita a operação. Para conferir o modelo, abra o arquivo deste passo em outra janela do Blender e compare pelo mesmo ângulo.</p></details>
 <div class="row">${act('Quero repetir amanhã','drill','small',1)}${act('Consegui sem ajuda','drill','small',2)}</div>
 <small id="drillState" role="status">${drillStatus(l.id+'-'+j)}</small></section>`;
}
function drillQueue(){
 const list=Object.entries(S.drills).sort((a,b)=>a[1].due-b[1].due);
 if(!list.length)return '';
 const today=list.filter(([,d])=>d.due<=Date.now());
 return `<section class="panel stack"><h2>Revisão por passo · ${today.length} para hoje</h2>
 <p>Refaça a tarefa de memória. Abra o passo para conferir e registrar sua nova tentativa.</p>
 ${list.map(([id,d])=>{
 const [i,j]=id.split('-').map(Number),st=L[i].steps[j];
 return `<details class="tip"><summary>${num(i+1)}.${j+1} · ${esc(st.heading||L[i].title)} · ${d.due<=Date.now()?'Hoje':new Date(d.due).toLocaleDateString('pt-BR')}</summary>
 <div class="list"><p>${rich(recallPrompt(L[i],j))}</p>${act('Abrir passo','repeatDrill','small',id)}</div></details>`;
 }).join('')}</section>`;
}
function inspectionHTML(){
 return `<details class="box"><summary>Verificar meu exercício no Blender</summary><div class="inner list">
 <p>Salve seu arquivo antes de abrir uma referência. Compare em outra janela. Use F12 para ver a câmera do estudo. Linhas de seleção, eixos e pontos coloridos em alguns renders são guias didáticas.</p>
 <p>Complemento opcional para Blender 4.3 ou superior. Em Edit › Preferences › Add-ons, abra o menu no canto superior direito e escolha Install from Disk. Selecione o arquivo .py e ative Ateliê 3D • Inspeção.</p>
 ${dl('files/atelie_inspecao.py','Baixar complemento local · .py')}
 <p>Selecione uma malha em Object Mode. Na vista 3D, use N › Ateliê › Verificar meu exercício. Confira dimensões, escala, pontos próximos, bordas, orientação e pesos. O teste lê a malha base sem modificar ou enviar seu projeto. Uma abertura pode ser intencional. A avaliação da forma continua sendo sua.</p>
 <p>Sem instalar nada, use N › Item para medidas. Em Edit Mode, use Select › Select All by Trait › Non-Manifold para investigar aberturas. Veja também a aula 11.</p></div></details>`;
}

let recallMode=false;
function recallPrompt(l,j){
 const s=l.steps[j];
 return s.exercise||('Tente reproduzir este resultado no seu arquivo. '+s.check);
}
function recallCard(l,j){
 const st=l.steps[j];
 return `<section class="stack"><h2>Treino de memória</h2>
 <p class="read">${rich(recallPrompt(l,j))}</p>
 <p class="sub">Parta da versão anterior. Antes de abrir a pista, escolha a operação e antecipe o efeito. Se este for o primeiro contato com a técnica, use o passo guiado.</p>
 <details class="tip" id="drillHelp"><summary>Ver pista e explicação</summary>
 <p>${rich(st.fix||st.alt)}</p><details class="tip"><summary>Conferir o passo guiado</summary><p>${rich(st.do)}</p><p>${rich(st.check)}</p></details></details>
 <div class="row">${act('Rever amanhã','drill','small',1)}${act('Refiz sem guia','drill','small',2)}</div>
 <small id="drillState" role="status">${drillStatus(l.id+'-'+j)}</small></section>`;
}
function study(){
 let l=L[idx],m=M[l.mod],a=group(l.mod),p=S.step[idx]??0,n=l.steps.length,s=l.steps[p],end=p===n,bench=lessonBench(idx,p);
 S.last=idx;S.step[idx]=p;save();
 let links=[l.file,...(l.other||[])].filter(Boolean);
 main.innerHTML=`<div class="path"><a href="#aulas">Aulas</a> / <a href="#aulas/${l.mod}">${m.name}</a> / ${num(idx+1)}</div><div class="lesson"><div class="column">
 <section class="list"><div class="spread"><div class="meta">${ico('time',16)} ${l.mins} min <i></i> ${m.level} ${S.done[idx]?'<strong class="done">Concluída</strong>':''}</div>${act(ico('save',17,!!S.fav[idx])+(S.fav[idx]?'Salva':'Salvar aula'),'fav','small '+(S.fav[idx]?'selected':''))}</div><h1>${esc(l.title)}</h1><p>${rich(l.goal)}</p>${idx===0?'<small>Depois de salvar, escolha Fazer desafio para montar as três caixas da loja da Lia em mais 5 minutos.</small>':''}</section>
 <section class="panel stack" id="stage">
 <div class="spread"><span class="tagline">${end?'Prática independente':'Passo '+(p+1)+' de '+n}</span>${act('Onde clicar?','layout','plain')}</div>
 <div class="segments">${[...l.steps,{}].map((step,j)=>`<button type="button" title="${j===n?'Desafio':'Passo '+(j+1)}" aria-label="${j===n?'Desafio':'Passo '+(j+1)}" data-act="step" class="${j<p?'seen':j===p?'here':''}" data-val="${j}"></button>`).join('')}</div>
 ${!end?act(recallMode?'Voltar ao passo guiado':'Tentar de memória','recall','small'):''}
 ${!end?recallMode?recallCard(l,p):`${s.heading?'<h2>'+esc(s.heading)+'</h2>':''}<p class="read">${rich(s.do)}</p>
 ${idx===0&&p<2?mapHTML():''}
 ${bench!==undefined?benchHTML(bench):stepReference(l,p)}
 ${l.video?`<div class="spread"><small>Estudo de referência · ${fileNames[videos.indexOf(l.video.slice(6,-4))]||'Movimento'}</small>${act(ico('video')+'Ver movimento','movie','small',l.video)}</div>`:''}
 <div class="success"><strong>O que observar</strong>${rich(s.check)}</div>
 ${s.exercise?drillHTML(l,p):''}
 <details class="tip"><summary>Não consegui. O que posso tentar?</summary><p>${rich(s.alt)}</p></details>`:
 `<h2>Agora, sem copiar</h2><p class="read">${rich(l.challenge)}</p>${delivery(l)}${idx===0?firstBuild():""}${reviewLabels.map((label,j)=>`<label class="check"><input type="checkbox" data-test="${j}" ${(S.test[idx]||[])[j]?'checked':''} ${S.done[idx]?'disabled':''}>${label}</label>`).join('')}${S.done[idx]?act('Reabrir para praticar','reopen','plain'):'<small>Confirme os três itens para concluir.</small>'}`}
 <div class="spread">${p?act('Voltar','step','',p-1):idx?link('Aula anterior','#aula/'+(idx-1),'btn small'):''}${!end?act(p+1<n?'Próximo passo':'Fazer desafio','step','primary',p+1):S.done[idx]?link(idx<L.length-1?'Próxima aula':'Ver meu caderno',idx<L.length-1?'#aula/'+(idx+1):'#caderno','btn primary'):'<button data-act="finish" id="finish" class="primary">Concluir aula</button>'}</div></section>
 ${caseLink(l)}${projectBanner(l.mod)}${vizLabs(idx)}${practiceLink(l)}${toolsFor(l)}${academyLinks(l)}
 <section class="panel stack">${notesField(l)}</section>
 <section id="materials" class="stack"><h2>Materiais da aula</h2>${l.steps[0].checkpoint?inspectionHTML():''}${idx===0?'<p>Comece pelo Blender 4.5 LTS e use o mapa de teclas padrão. Você pode estudar tudo com mouse e teclado. Não precisa saber desenhar.</p>':''}
 ${links.length?'<div class="box stack"><p>Abra uma cópia para comparar com seu trabalho. Os estudos mostram técnicas específicas e podem diferir da sua etapa.</p>'+links.map(fileLink).join('')+'</div>':''}
 ${l.book?tabLink('files/Blender_DIEP.pdf#page='+(l.book+8),'Abrir apostila complementar · p. '+(l.book+8)):''}
 <div class="twocol">${l.refs.map(ref).join('')}</div></section>
 </div><aside class="stack"><section class="panel stack"><span class="tagline">Módulo ${num(l.mod+1)}</span><h3>${m.name}</h3>${bar(total(a),a.length)}<small>${total(a)} de ${a.length} concluídas</small><div>${a.map(entry).join('')}</div><div class="hint"><strong>Entrega do módulo</strong>${m.test}</div></section><div class="panel list">${act(ico('caderno')+'Anotar uma dúvida','notear') }${act(ico('biblioteca')+'Materiais da aula','materials') }${link(ico('atalhos')+'Treinar atalhos','#atalhos','btn')}</div></aside></div>`;
 $('#note').oninput=e=>{S.notes[idx]=e.target.value;save();$('#saved').textContent=local?'Anotação salva neste navegador':'Faça um backup no Caderno'};
 if(!end&&!recallMode&&bench!==undefined)meshViewer();
 valid();
}
function valid(){if($('#finish'))$('#finish').disabled=![0,1,2].every(j=>S.test[idx]?.[j])}
function gotoStep(p){if(!Number.isInteger(p)||p<0||p>L[idx].steps.length)return;S.step[idx]=p;study();$('#stage').scrollIntoView({block:'start'})}
function finish(){if($('#finish')?.disabled)return;S.done[idx]=Date.now();S.due[idx]=Date.now()+2*day;save();study();let l=L[idx],a=group(l.mod),complete=total(a)===a.length;
 pop(complete?'Módulo concluído':'Aula concluída',`<div class="stack">${progress()}<h3>${esc(l.title)}</h3><p>${complete?'Antes de avançar, confira a entrega do módulo. '+M[l.mod].test:'Daqui a dois dias, tente o desafio de memória. Ele aparecerá no Caderno.'}</p>${idx<L.length-1?link('Próxima aula · '+L[idx+1].title,'#aula/'+(idx+1),'btn primary'):link('Rever minha produção','#caderno','btn primary')}${complete?link('Testar o módulo no Estúdio',newUrl(l.mod),'btn'):''}${act('Parar por hoje','close')}</div>`)}


function gallery(kind){let lia=kind==='lia',pics=lia?['base','corpo','perfil','costas','avental','rosto','reacao'].map(x=>'media/lia/lia-'+x+'.jpg'):[1,2,3,4,5,6].map(x=>'media/vigia/vigia'+x+'.jpg');return `<details class="box"><summary>${ico('zoom')} Referências · ${lia?'Lia':'O Vigia'}</summary><div class="inner twocol">${pics.map((pic,i)=>`<button class="art" data-act="zoom" data-val="${pic}"><img src="${pic}" loading="lazy" alt="${lia?['Volumes','Corpo','Perfil','Costas','Uniforme','Rosto','Reação'][i]:'Estudo '+(i+1)}"><span>${ico('zoom')}</span></button>`).join('')}</div></details>`}
function timing(){return `<div class="box list"><h3>Laboratório de ritmo</h3><p>Compare a duração do plano com o número de mudanças de pose. Mantenha a reprodução em 24 quadros por segundo.</p><label for="seconds">Duração em segundos</label><input id="seconds" type="number" value="4" min="1" max="600" step="1"><label for="hold">Manter cada pose por</label><select id="hold"><option value="1">1 quadro</option><option value="2" selected>2 quadros</option><option value="3">3 quadros</option></select><div class="success" id="result">96 quadros · até 48 poses · 12 poses por segundo</div><p class="sub">Para segurar cada pose, use interpolação Constant entre chaves espaçadas pelo intervalo escolhido. A câmera pode continuar suave.</p>${act('Comparar movimentos','movie','small','media/demo2.mp4')}</div>`}
function topology(){
 let rings=[0,1,2,3].map(i=>Array.from({length:16},(_,k)=>{let t=k*Math.PI/8;return [160+(80+19*i)*Math.cos(t),86+(20+17*i)*Math.sin(t)]}));
 return `<details class="box"><summary>Estudo de malha · anéis ao redor do olho</summary><div class="inner stack"><svg viewBox="0 0 320 172" style="max-height:245px" aria-label="Quatro anéis com dezesseis vértices ligados formando quadriláteros">${rings.map((a,i)=>`<polygon fill="none" points="${a.map(p=>p.join(',')).join(' ')}" stroke="${i<2?'#ff883d':'#70b7ce'}" stroke-width="1.5"/>`).join('')}${rings[0].map(([x,y],k)=>`<line x1="${x}" y1="${y}" x2="${rings[3][k][0]}" y2="${rings[3][k][1]}" stroke="#92a4b3"/>`).join('')}${rings.flat().map(([x,y])=>`<circle r="2" cx="${x}" cy="${y}" fill="white"/>`).join('')}</svg><p>Este esquema isola quatro anéis de quadriláteros. Passe o dedo sobre o anel interno. Ele dá a volta na abertura sem terminar na pálpebra. O anel seguinte permite controlar a dobra. A quantidade de pontos é ilustrativa.</p><p>Em uma cópia, desloque a faixa de cima para simular uma piscada. Observe de perfil se ela acompanha o globo. Distribua a compressão, preserve os cantos e desvie encontros de muitas arestas para regiões com pouco movimento. Teste também com a sobrancelha levantada.</p></div></details>`
}
const shots=[['001–072','Fachada vazia, o letreiro vibra.'],['073–120','A mão de Lia destaca o recibo. O clique marca o corte.'],['121–216','Lia para e olha para a porta.'],['217–288','A porta abre sobre um corredor vazio.'],['289–384','Uma voz fora de quadro pergunta se ela ouviu.'],['385–480','Lia examina o reflexo, hesita e responde baixo.']];
function toolsFor(l){
 let b=l.book,m=l.mod;
 return ([29,30,41,43].includes(b)?eyeLab():'')+(m===3||[46,60].includes(b)?timing():'')+([29,30,41,42].includes(b)?topology():'')+([4,5,8,9].includes(m)||b===30?gallery('lia'):'')+(m===7||m===6?gallery('vigia'):'')+(m===11&&l.id<84?`<div class="box stack"><h3>Depois do expediente</h3><small>Folha de planos · 20 s · 24 fps · sem créditos</small>${shots.map(([t,a],i)=>`<div class="list"><b class="orange mono">P0${i+1}0 · ${t}</b><p>${a}</p></div>`).join('')}</div>`:'')+([34,37,38,39,40].includes(b)?`<div class="box list"><h3>O braço perdeu volume?</h3><p>Compare as mesmas vistas a 0°, 45°, 90° e 120°. Comece com o corretivo em zero. Desative uma variável por vez em uma cópia.</p>${[['A malha já está amassada em repouso','Desligue a exibição do Armature. Se o defeito continuar, investigue pontos duplicados, normais e espaçamento dos anéis. Uma dobra precisa de espaço tanto por dentro quanto por fora.'],['O cotovelo gira fora do centro','Ative In Front nos dados do esqueleto. Compare o pivô com a articulação em vista frontal e lateral antes de pintar pesos.'],['A dobra puxa uma região distante','Selecione os pontos afetados em Edit Mode e confira N › Item › Vertex Weights. Remova influências estranhas e normalize as restantes. Repita a pose.'],['Só falta volume no ângulo extremo','Compare Preserve Volume ligado e desligado. Se os pesos e o pivô estão bons, experimente uma forma corretiva gradual. Teste a dobra também com o antebraço torcido.']].map(([t,p])=>`<details class="tip"><summary>${t}</summary><p>${p}</p></details>`).join('')}</div>`:'')
}
function library(){
 main.innerHTML=`<div class="column">${heading('Referências e arquivos','Biblioteca','Estude as peças por dentro. Faça sua versão primeiro e compare a silhueta, os valores e o movimento.')}<div class="row">${dl('files/modelos.zip','17 modelos .blend em ZIP','btn primary')}${tabLink('files/Blender_DIEP.pdf','Apostila de produção · PDF')}${act(ico('video')+'Demonstração','movie','small','media/demo.mp4')}${act('Ver referências','external','small')}</div><div class="tip">A apostila complementar reúne 64 aulas em outra ordem. O site acrescenta 53 aulas e oficinas e usa sua própria numeração. Os vídeos locais são estudos visuais silenciosos. As aulas de outros professores abrem nos sites dos autores.</div>
 <div class="twocol">${files.map((f,i)=>`<div class="box list"><div class="row tile" style="padding:0"><img loading="lazy" src="media/${stills[i]}" alt=""><div class="grow"><h3>${fileNames[i]}</h3><small>${fileInfo[i]}</small></div></div><div class="row">${dl('files/'+f+'.blend','Baixar .blend')}${videos[i]?act(ico('play',14,true)+'Ver clipe','movie','small','media/'+videos[i]+'.mp4'):act(ico('zoom')+'Ampliar','zoom','small','media/'+stills[i])}</div></div>`).join('')}</div>
 <div id="external" class="stack"><h2>Vídeos, livros e professores</h2><p>Os materiais pagos são opcionais. Algumas demonstrações usam versões anteriores do Blender ou outro programa. Observe a técnica e procure o comando equivalente com F3.</p>
 <div class="row filters">${search('Buscar tema ou professor')}${choose('type',['Todos os formatos','Vídeo','Leitura','Livro','Curso','Mentoria','Ferramenta'],'Formato')}${choose('lang',['Todos os idiomas','PT-BR','EN','PT/EN'],'Idioma')}${choose('price',['Todos os acessos','Gratuito','Pago','Parcial'],'Acesso')}</div><div class="meta" id="count"></div><div id="links" class="twocol"></div></div></div>`;
 function update(){let a=R.map((r,i)=>{if((!$('#type').value||r.type===$('#type').value)&&(!$('#lang').value||r.lang===$('#lang').value)&&(!$('#price').value||r.price===$('#price').value)&&norm([r.title,r.use,r.author,r.topic].join(' ')).includes(norm($('#filter').value)))return ref(i+1)}).filter(Boolean);
 $('#count').textContent=a.length+' de '+R.length+' referências';$('#links').innerHTML=a.join('')||empty}
 update();['#filter','#type','#lang','#price'].forEach(id=>$(id).oninput=update)
}
function keys(){
 main.innerHTML=`<div class="column">${heading('Prática rápida','Treino de atalhos','Mapa padrão do Blender 4.5. Treine aqui e repita no Blender com o ponteiro sobre o editor indicado.')}<div id="game" class="panel stack"></div><div class="spread"><h2>Guia de consulta</h2><small>${shortcuts.length} atalhos</small></div>${search('Digite o atalho ou o que quer fazer')}<div id="keylist" class="keyboard list"></div></div>`;
 function update(){$('#keylist').innerHTML=shortcuts.filter(a=>norm(a.join(' ')).includes(norm($('#filter').value))).map(([k,t,c,h])=>`<div class="box"><div><kbd>${k}</kbd></div><div class="list"><strong>${t}</strong><small>${c}</small><p>${h}</p></div></div>`).join('')||empty}
 update();$('#filter').oninput=update;quiz=null;game();
}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function start(ids){quiz={ids:ids||shuffle(shortcuts.map((_,i)=>i)).slice(0,5),i:0,wrong:[],answer:null};game()}
function game(){
 const g=$('#game');if(!quiz){g.innerHTML=`<h2>Cinco perguntas por rodada</h2><p>Descubra qual tecla executa cada ação. A resposta inclui o caminho pelo menu. Você pode repetir só o que errou.</p>${S.quiz.length?'<small>Última rodada · '+S.quiz.at(-1)+'</small>':''}<div class="row">${act('Começar treino','train','primary')}${act('Treinar o básico','basic')}</div>`;return}
 let {ids,i,answer,wrong}=quiz;
 if(i===ids.length){let score=(ids.length-wrong.length)+' de '+ids.length+' acertos';S.quiz.push(score);S.quiz=S.quiz.slice(-20);save();g.innerHTML=`<h2>${score}</h2><p>${wrong.length?'Abra o Blender e experimente as teclas que geraram dúvida antes de repetir.':'Agora tente repetir as ações no Blender sem consultar a lista.'}</p><div class="row">${wrong.length?act('Refazer erros','retry','primary'):''}${act('Nova rodada','train')}</div>`;return}
 let id=ids[i],[k,t,c,h]=shortcuts[id];if(answer===null)quiz.opts=shuffle([id,...shuffle(shortcuts.map((_,j)=>j).filter(j=>j!==id)).slice(0,3)]);
 g.innerHTML=`<div class="tagline">Pergunta ${i+1} de ${ids.length}</div><small>${c}</small><h2>${t}</h2><div class="twocol">${quiz.opts.map((j,q)=>`<button data-act="answer" data-val="${j}" ${answer!==null?'disabled style="opacity:1"':''} class="${answer!==null?(id===j?'done':answer===j?'selected':''):''}"><small>${String.fromCharCode(65+q)}</small><kbd>${shortcuts[j][0]}</kbd></button>`).join('')}</div>${answer===null?'<small>Escolha na tela ou use as letras A, B, C e D para marcar a alternativa.</small>':`<div class="${answer===id?'success':'hint'}"><strong>${answer===id?'Acertou':'Resposta correta'} · ${k}</strong>${h}</div>${act(i+1===ids.length?'Ver resultado':'Próxima pergunta','nextQ','primary')}`}`
}
function answer(j){if(!quiz||quiz.answer!==null||quiz.i>=quiz.ids.length)return;quiz.answer=j;if(j!==quiz.ids[quiz.i])quiz.wrong.push(quiz.ids[quiz.i]);game()}
function notes(){
 let logged=L.filter(l=>S.notes[l.id]?.trim()),due=L.filter(l=>S.due[l.id]&&S.done[l.id]).sort((a,b)=>S.due[a.id]-S.due[b.id]),ready=due.filter(l=>Date.now()>=S.due[l.id]),marked=L.filter(l=>S.fav[l.id]);
 main.innerHTML=`<div class="column"><div class="spread">${heading('Área de estudo','Meu caderno','Guarde o que aprendeu e volte aos exercícios sem consultar as instruções.')}${progress()}</div>
 <div class="panel stack"><h3>${S.last===null?'Seu primeiro exercício':'Continuar de onde parei'}</h3>${entry(L[resume()])}<div class="row">${link(S.last===null?'Começar aula':'Abrir aula','#aula/'+resume(),'btn primary')}${act('Minha rotina','perfil')}</div></div>
 <div class="stack"><h2>Revisões · ${ready.length} para hoje</h2>${!due.length?'<p>Conclua uma aula para agendar o primeiro desafio em dois dias.</p>':due.map(l=>`<details class="box"><summary><span class="grow">${l.title}</span><small>${S.due[l.id]<=Date.now()?'Revisar hoje':new Date(S.due[l.id]).toLocaleDateString('pt-BR')}</small></summary><div class="inner stack"><p>${rich(l.challenge)}</p><details class="tip"><summary>Conferir o resultado</summary><p>${rich(l.test)}</p></details><div class="row">${act('Consegui · rever em 7 dias','passed','small',l.id)}${act('Repetir amanhã','failed','small',l.id)}${link('Voltar à aula','#aula/'+l.id,'btn small')}</div></div></details>`).join('')}</div>
 ${caseNotebook()}${studioNotebook()}${monthNotebook()}${drillQueue()}${practiceNotes()}<section class="stack"><h2>Anotações</h2>${logged.map(l=>`<div class="box list">${entry(l)}<p style="white-space:pre-wrap">${esc(S.notes[l.id])}</p></div>`).join('')||'<p>Escreva suas dúvidas no campo de notas de cada aula. Elas aparecerão aqui.</p>'}</section>
 <section class="stack"><h2>Aulas salvas</h2>${marked.map(entry).join('')||'<p>Use o marcador no alto de uma aula para guardá-la.</p>'}</section>
 <div class="panel stack"><h3>Progresso e backup</h3><p>O registro fica no navegador deste dispositivo. Antes de apagar os dados do site ou trocar de computador, baixe o backup e importe no novo navegador. Guarde seus arquivos .blend separadamente.</p><div class="row">${act(ico('download')+'Baixar backup','backup')}${act('Importar backup','load')}${act('Exportar resumo','txt')}</div><input type="file" hidden id="restore" accept=".json,application/json"></div></div>`;
 $('#restore').onchange=restore;listenMonth();
}
function download(name,type,content){let a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)}
function exportText(){download('Caderno-DIEP.txt','text/plain;charset=utf-8','ATELIÊ 3D · DIEP\n'+total(L)+' de '+L.length+' aulas concluídas\n\n'+caseText()+studioAllText()+practiceText()+L.filter(l=>S.notes[l.id]||l.id in S.step||S.fav[l.id]).map(l=>[num(l.id+1)+' · '+l.title,S.done[l.id]?'Concluída':'Em estudo','Critério de entrega · '+l.test,S.notes[l.id]||''].join('\n')).join('\n\n'))}
// Tanto a importação como a inicialização usam a estrutura v1.
function readNotebook(a){
 const b=blank();
 if(a?.version!==1)throw Error('Versão incompatível');
 for(const key of ['step','notes','test','done','fav','due']){
  if(!a[key]||typeof a[key]!=='object'||Array.isArray(a[key]))throw Error('Caderno incompleto');
 }
 for(let l of L){let i=l.id;
 if(Number.isInteger(a.step[i])&&a.step[i]>=0&&a.step[i]<=l.steps.length)b.step[i]=a.step[i];
 if(typeof a.notes[i]==='string')b.notes[i]=a.notes[i];
 if(Array.isArray(a.test[i]))b.test[i]=a.test[i].slice(0,3).map(v=>v===true);
 if(a.fav[i]===true)b.fav[i]=true;
 if(Number.isFinite(a.done[i])&&a.done[i]>0){b.done[i]=a.done[i];b.due[i]=Number.isFinite(a.due[i])?a.due[i]:Date.now()}
 }
 if(Number.isInteger(a.last)&&L[a.last])b.last=a.last;
 if(Array.isArray(a.quiz))b.quiz=a.quiz.filter(t=>typeof t==='string'&&/^\d+ de \d+ acertos$/.test(t)).slice(-20);
 for(const l of L)l.steps.forEach((st,j)=>{
  const id=l.id+'-'+j, record=a.drills?.[id];
  if(st.check && record && typeof record==='object' && [1,2].includes(record.state) && Number.isSafeInteger(record.due) && record.due>0 && record.due<=8640000000000000)b.drills[id]={state:record.state,due:record.due};
 });
 b.practice=safePractice(a.practice);
 b.studio=safeStudio(a.studio);
 b.cases=cleanCases(a.cases);
 if(Number.isInteger(a.route)&&routes[a.route])b.route=a.route;
 return b;
}
let restoreData;
async function restore(e){
 let f=e.target.files[0];if(!f)return;
 try{if(f.size>10000000)throw Error();let b=readNotebook(JSON.parse(await f.text()));
 restoreData=b;pop('Usar este backup?',`<div class="stack"><p>O arquivo contém ${Object.keys(b.done).length} aulas concluídas. Há ${Object.keys(b.studio).length} projetos autorais com registro. A importação substitui o caderno atual deste navegador. Baixe antes uma cópia do seu progresso.</p>${act('Substituir meu caderno','replace','primary')}${act('Cancelar','close')}</div>`)
 }catch{notice('Backup inválido. Escolha um arquivo JSON exportado pelo Ateliê.')}e.target.value='';
}


function profile(){pop('Sua rotina de estudo',`<div class="stack"><h2>Rotina no Blender</h2>${progress()}<div class="hint"><strong>Para um dia cheio</strong>Reserve 15 minutos. Abra o último arquivo, execute só um passo e anote o próximo movimento. Ao voltar, tente repetir de memória antes de ler.</div><h3>Uma semana possível</h3><p>Faça três sessões curtas de 30 minutos durante a semana e uma oficina de 90 minutos no dia livre. Use a primeira para observar, a segunda para construir, a terceira para corrigir. Na oficina, refaça uma variação e guarde duas capturas para comparar.</p><h3>Exemplo para notebook com 8 GB</h3><p>Com 8 GB de RAM, comece em Solid. Desligue a subdivisão de prévia quando não precisar dela. Teste texturas de 1024 px, tecido com poucos pontos e 24 quadros antes de simular o plano inteiro. Para placas NVIDIA compatíveis, experimente Cycles com OptiX em Edit › Preferences › System e GPU Compute nas propriedades de render. Compare um quadro antes de decidir.</p><p>Seu progresso fica neste navegador. Faça uma cópia pelo Caderno.</p>${link('Meu caderno','#caderno','btn primary')}</div>`)}
function method(){pop('Método e fontes',`<div class="stack"><h3>Aprender a enxergar o erro</h3><p>Comece seguindo os comandos. Depois faça uma variação, sem olhar. Se falhar, mantenha a câmera fixa e mude apenas uma variável. Guarde duas capturas com o número do quadro e explique a diferença no Caderno.</p><p>Os arquivos foram produzidos e testados no Blender 4.3.2. Para estudo, recomendo o Blender 4.5 LTS, teclado padrão e nomes de menu em inglês com orientação em português. A apostila mantém sua própria sequência de 64 aulas. Siga a ordem da trilha para incluir as oficinas da Lia e do Vigia.</p><h3>Como avaliar uma entrega</h3><p>Dê de zero a dois pontos para legibilidade, técnica, adaptação a outra situação, diagnóstico e organização. Zero significa que falta uma evidência. Um ponto indica que precisou de ajuda. Dois significam que conseguiu sozinho e sabe demonstrar. Busque pelo menos oito pontos sem nenhum zero.</p><p>Nas práticas de estúdio, a nota é uma autoavaliação. A imagem de comparação fica em memória e não entra no backup. O caderno propõe revisões em dois dias e, depois, em um ou sete dias. Os intervalos são sugestões de estudo. O site registra sua autoavaliação. Não examina arquivos .blend, não inclui acompanhamento humano e não certifica habilitação profissional.</p><h3>Sobre as referências</h3><p>As capas, as três vistas, o retrato humano e o cão são ilustrações conceituais geradas para a trilha. As imagens de estudo e os clipes locais mostram exercícios de modelagem e movimento. A Biblioteca identifica autores, idioma e acesso das referências externas. Preços e disponibilidade podem mudar. Os programas de escolas servem como referência de formação e não representam parceria.</p>${[40,74,31,53,72,34,35,36].map(ref).join('')}${link('Abrir a Biblioteca','#biblioteca','btn primary')}</div>`)}
function find(){pop('Buscar no curso','<div class="stack"><input id="query" type="search" aria-label="Termo de busca" placeholder="Ex. cotovelo, roupa, Lia ou UV"><div id="results"></div></div>');let q=$('#query');
 function run(){let t=q.value.trim(),a=L.filter(l=>findL(t,l)).sort((a,b)=>Number(norm(b.title).includes(norm(t)))-Number(norm(a.title).includes(norm(t)))),b=t?R.map((r,i)=>norm([r.title,r.author,r.topic].join(' ')).includes(norm(t))?ref(i+1):'').filter(Boolean):[];
 let matches=W.map((w,i)=>t&&norm([w.title,w.family,w.goal].join(' ')).includes(norm(t))?link('Prática '+num(i+1)+' · '+esc(w.title),'#praticas/'+i,'entry'):'').filter(Boolean);
 $('#results').innerHTML=(matches.length?'<h3>Práticas · '+matches.length+'</h3>'+matches.join(''):'')+(a.length?'<h3>Aulas · '+a.length+'</h3>'+a.map(entry).join(''):'')+(b.length?'<div class="list"><h3>Referências</h3>'+b.join('')+'</div>':'')||empty}
 q.oninput=run;run();q.focus()
}
function movie(src){let i=videos.indexOf(src.slice(6,-4));pop(i<0?'Prévia dos laboratórios':fileNames[i],`<div class="stack"><video controls playsinline muted autoplay ${i<0?'':'loop'} src="${src}"></video><p>${i<0?'Demonstração silenciosa dos cinco primeiros arquivos de estudo. Veja como o cenário, o ritmo das poses, a dobra do braço e o tecido se comportam em movimento.':fileInfo[i]+' Use os controles para pausar ou repetir o estudo.'}</p>${dl(src,'Baixar vídeo MP4')}</div>`,true)}
document.addEventListener('click',e=>{
 let a=e.target.closest('a');if(a&&a.hash===location.hash&&dlg.open&&a.getAttribute('href').startsWith('#'))dlg.close();
 let b=e.target.closest('[data-act]');if(!b||b.disabled)return;let t=b.dataset.act,v=b.dataset.val,n=Number(v);
 switch(t){
 case 'metodo':method();break;case 'perfil':profile();break;case 'search':find();break;case 'close':dlg.close();break;
 case 'movie':movie(v);break;case 'zoom':pop('Referência de estudo',`<div class="stack"><img src="${v}" alt="Referência ampliada">${dl(v,'Baixar imagem')}</div>`,true);break;
 case 'layout':pop('Onde clicar no Blender',mapHTML());break;
 case 'map':{let wrap=b.closest('.list');wrap.querySelectorAll('.map button').forEach(el=>el.classList.remove('on'));b.classList.add('on');wrap.querySelector('#explain').textContent=mapTips[n];break}
 case 'eye':$('#eyeText').textContent=eyeTxt[n];$('#eyeView').src='media/olho'+n+'.webp';b.parentElement.querySelectorAll('button').forEach(el=>el.classList.toggle('selected',el===b));break;
 case 'drill':{
  const j=S.step[idx],id=idx+'-'+j;
  if(!L[idx]?.steps[j]?.check)break;
  if(!n)delete S.drills[id];
  else S.drills[id]={state:n,due:Date.now()+(n===1?1:7)*day};
  save();$('#drillState').innerHTML=drillStatus(id);
  if(n===1)$('#drillHelp').open=true;
  break
 }
 case 'repeatDrill':{
  const [target,j]=v.split('-').map(Number);
  if(!L[target]?.steps[j]?.check)break;
  recallMode=true;
  S.step[target]=j;save();location.hash='#aula/'+target;break
 }
 case 'refStep':changeReference(b,n);break;
 case 'compareStep':compareCapture();break;
 case 'boxes':case 'nextBox':{
  const target=$('#firstBuild'),view=Number(b.dataset.view||0);
  target.innerHTML=boxLesson(n,view);
  if(t==='nextBox'){target.focus({preventScroll:true});target.scrollIntoView({block:'start'})}
  else target.querySelector('[data-tab="'+b.dataset.tab+'"][aria-pressed="true"]').focus({preventScroll:true});
  break
 }
 case 'boxAnswer':$('#boxResult').textContent=n===-2?'Isso! De X = 2 até X = 0, o deslocamento é −2 m. Faça a mudança no Blender e confira pela frente.':n===0?'Zero é a posição de chegada. Quanto falta percorrer a partir de X = 2?':'Com +2 m a caixa iria para a direita, até X = 4. Tente o sentido oposto.';break;
 case 'recall':recallMode=!recallMode;gotoStep(S.step[idx]);break;
 case 'step':gotoStep(n);break;case 'fav':S.fav[idx]=!S.fav[idx];save();b.innerHTML=ico('save',17,S.fav[idx])+(S.fav[idx]?'Salva':'Salvar aula');b.classList.toggle('selected',S.fav[idx]);break;
 case 'materials':case 'external':$('#'+t).scrollIntoView();break;case 'notear':$('#note').focus();break;
 case 'finish':finish();break;case 'reopen':delete S.done[idx];delete S.test[idx];delete S.due[idx];gotoStep(0);break;
 case 'train':start();break;case 'basic':start([0,1,2,3,5]);break;case 'answer':answer(n);break;case 'nextQ':quiz.i++;quiz.answer=null;game();break;case 'retry':start(quiz.wrong.slice());break;
 case 'passed':case 'failed':S.due[n]=Date.now()+(t==='passed'?7:1)*day;save();notes();notice('Próxima revisão em '+new Date(S.due[n]).toLocaleDateString('pt-BR'));break;
 case 'backup':download('Atelie-DIEP.json','application/json',JSON.stringify(S));break;
 case 'load':$('#restore').click();break;case 'txt':exportText();break;
 case 'replace':if(restoreData){S=restoreData;restoreData=null;save();dlg.close();notes();if(local)notice('Caderno importado.')}break;
 }
});
document.addEventListener('input',e=>{
 let el=e.target;if(el.hasAttribute('data-test')){S.test[idx]??=[];S.test[idx][Number(el.dataset.test)]=el.checked;save();valid()}
 if(el.id==='seconds'||el.id==='hold'){let h=Number($('#hold').value),q=Number($('#seconds').value);$('#result').textContent=(!Number.isInteger(q)||q<1||q>600)?'Digite de 1 a 600 segundos inteiros.':`${24*q} quadros · até ${24*q/h} poses · ${24/h} poses por segundo`}
});
document.addEventListener('keydown',e=>{
 if(!L)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dlg.open)find();return}
 if(dlg.open||e.metaKey||e.ctrlKey||e.altKey||e.repeat||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;
 if(where==='atalhos'&&quiz&&quiz.i<quiz.ids.length&&/^[abcd]$/i.test(e.key))answer(quiz.opts[e.key.toLowerCase().charCodeAt(0)-97]);
});
async function init(){
 let data;
 if(location.protocol==='file:')data=localCourse;
 else{const response=await fetch('curso.json');if(!response.ok)throw Error('Falha ao carregar curso.json');data=await response.json();}
 L=data.lessons;M=data.mods;R=data.refs;W=data.work;
 S=blank();
 try{
  const old=localStorage.getItem(key);
  if(old!==null)S=readNotebook(JSON.parse(old));
 }catch{
  local=false;protectNotebook=true;
  notice('Falha ao ler o caderno anterior. O registro original será preservado. Importe seu backup no Caderno.');
 }
 window.addEventListener('hashchange',render);render()}


const eyeTxt={1:'Olho aberto. A e B usam as mesmas posições de repouso. Confira o contorno das pálpebras perto dos cantos.',15:'Observe a mancha clara sobre a pálpebra esquerda. A interpolação em linha reta atravessa o volume do globo. À direita, a forma Arco.L conduz a pele para fora durante o fechamento.',24:'As duas versões chegam à mesma pose fechada. Um bom quadro inicial e um bom quadro final ainda podem esconder uma interseção no caminho.'};
function eyeLab(){return `<section class="panel stack"><div class="tagline">Laboratório · A e B</div><h2>Por que a pálpebra atravessa o olho?</h2><div class="row">${[1,15,24].map((n,i)=>act(['01 · Aberto','15 · Meio','24 · Fechado'][i],'eye','small '+(i===1?'selected':''),n)).join('')}</div><img src="media/olho15.webp" id="eyeView" alt="Comparação entre fechamento linear e fechamento com correção de arco"><p id="eyeText" aria-live="polite">${eyeTxt[15]}</p>${dl('files/11_Palpebra_AB.blend','Estudo da pálpebra · .blend')}<details class="tip"><summary>Como reproduzir a correção</summary><p>1. Salve uma cópia do estudo. No Outliner selecione B_Dobra. Abra Object Data Properties, o triângulo verde, e localize Shape Keys. Basis é a forma original. Blink.L fecha o olho. Arco.L afasta a pálpebra da esfera no meio do percurso.</p><p>2. Digite 15 no campo de quadro atual. Confira Blink.L em 0,5 e Arco.L em 1. Desative a caixa de ativação de Arco.L na lista e observe a superfície. Reative e compare. Pressione F12 para ver a comparação com materiais.</p><p>3. Agora selecione A_Dobra. No quadro 15, em Arco.L, ajuste Value para 1. Passe o ponteiro sobre o valor e pressione I. Repita em 19. Confira 7 e 24 com valor zero. Avance um quadro de cada vez. Veja se o problema reaparece ao reabrir o olho e corrija o quadro 34.</p><p>4. Para criar o corretivo no seu rosto, guarde uma cópia. Com a piscada em 0,5, adicione uma chave relativa nova com +, chame de Arco.L e ajuste Value para 1. Com essa chave ativa, entre em Edit Mode. Em perfil, mova pequenas faixas para a frente até acompanharem a esfera. Preserve os cantos. Volte ao modo Objeto. Grave a correção em 0 nos extremos e em 1 no meio. Examine as posições intermediárias e ajuste a curva se for preciso.</p><p>O arquivo usa 48 quadros para facilitar a inspeção. Transfira a solução para uma piscada mais rápida depois. A grade da direita é um modificador Wireframe para estudo.</p></details></section>`}



let localPic=null;
function releaseLocal(){if(localPic)URL.revokeObjectURL(localPic);localPic=null}
const pics={capa:'Capa original',cena:'Busto no Blender',vistas:'Proposta de três vistas',cor:'Cor e luz',gesso:'Argila',frente:'Frente • quadro 1',olhar:'Olhar 3D',olhos:'Ilustração do olhar',recibo:'Lia no mercado',escultura:'Conceito de escultura',topologia:'Conceito de topologia',pele:'Estudo de material',sem:'Sem quatro efeitos',close:'Material completo',humano:'Referência de pele',animal:'Referência canina',gt1:'Bloco',gt2:'Carroceria',gt3:'Pintura',gt4:'Estúdio',camera:'Câmera de cinema',radio:'Rádio e cadeira',tecido:'Pano de referência',monstro:'Criatura de referência',vigia:'Vigia • estudo inicial',pano:'Pano • estudo inicial',inic:'Lia • estudo inicial',final:'Caixa de luz'};
const filePic=n=>({capa:'media/hero.webp',vigia:'media/vigia/vigia-capa.jpg',pano:'media/pano.webp',inic:'media/lia/lia-rosto.jpg'})[n]||'media/pratica/'+n+'.webp';
const comps={
 capa:['Capa e render','capa','cena','Observe a linha dos olhos, a ponta do nariz e o triângulo da presilha. O recorte alinha os olhos aproximadamente. A boca e o queixo ainda diferem.'],
 argila:['Argila e pintura','gesso','cor','A câmera e a pose são iguais. Observe quanto da forma já aparece no cinza. O fundo foi desligado na argila.'],
 primeira:['Duas versões da Lia','inic','cor','O primeiro exercício é uma boneca articulada. O busto novo foi construído do zero para o close da capa. A pose e o enquadramento mudam.'],
 pele:['Material de pele','sem','close','Câmera e luz fixas. À direita há dispersão, microrrelevo, rugosidade variável e manchas. O grão do render pode parecer textura.'],
 carro:['Bloco e carro','gt1','gt4','Veja o que já estava definido no bloco. O entre-eixos e a altura importam antes do brilho.'],
 pintura:['Pintura e estúdio','gt3','gt4','Acompanhe o reflexo no arco da roda. Observe como o fundo e a luz alteram o contraste.'],
 humano:['Luz no retrato','humano','humano','Estudo ilustrativo gerado. As duas metades são referências de luz, sem equivalência exata entre pixels.'],
 animal:['Argila e pelo','animal','animal','Conceito gerado para comparar silhuetas. Use o atlas para decidir as inserções e localize o jarrete.'],
 objetos:['Câmera e rádio','camera','radio','Dois conceitos da trilha. Estude o metal mais polido junto à borracha e a separação das peças.'],
 monstro:['Da silhueta ao projeto','monstro','vigia','O conceito com galhadas será seu novo projeto. O Vigia de estudo tem outro desenho.'],
 tecido:['Pano e colisão','tecido','pano','O conceito define a meta de brilho. O arquivo inicial permite treinar o comportamento físico.']
};
const sets={capa:'capa vistas frente gesso cor cena olhos olhar recibo',argila:'escultura gesso cor topologia frente vistas',pele:'humano pele sem close',humano:'humano pele sem close',carro:'gt1 gt2 gt3 gt4',objetos:'camera radio gt2 gt4',animal:'animal monstro',monstro:'monstro animal vigia',tecido:'tecido pano'};
const criteria=['Proporção e silhueta','Construção e deformação','Acabamento e luz','Resposta à mudança','Arquivo e explicação'];
function safePractice(src={}){
 let result={};W.forEach((w,i)=>{let r=src?.[i];if(!r)return;result[i]={checked:w.steps.map((_,j)=>r.checked?.[j]===true),note:typeof r.note==='string'?r.note:'',ratings:criteria.map((_,j)=>[1,2].includes(r.ratings?.[j])?r.ratings[j]:0),done:r.done===true}});return result
}
function practiceNotes(){let a=W.map((p,i)=>S.practice[i]?`<div class="box list">${link(`${num(i+1)} · ${p.title}${S.practice[i].done?' ✓':''}`,'#praticas/'+i,'current')}<p style="white-space:pre-wrap">${esc(S.practice[i].note||'Sem anotações por enquanto.')}</p><small>${(S.practice[i].checked||[]).filter(Boolean).length} de ${p.steps.length} etapas · ${(S.practice[i].ratings||[]).reduce((t,n)=>t+n,0)}/10 na autoavaliação</small></div>`:'').join('');
 return `<section class="stack"><h2>Práticas de estúdio</h2>${a||'<p>As etapas, as evidências e as avaliações aparecem aqui quando você abrir um projeto.</p>'}${link('Ver práticas','#praticas','btn')}</section>`}
function practiceText(){return W.map((p,i)=>{let v=S.practice[i];return v?`PRÁTICA · ${p.title}\n${v.checked.filter(Boolean).length}/${p.steps.length} etapas. ${v.done?'Revisada':'Em produção'}\n${criteria.map((t,j)=>t+' '+(v.ratings[j]||0)+'/2').join(' · ')}\n${v.note}\n\n`:''}).join('')}
function practiceLink(l){let i=W.findIndex(p=>p.lessons.includes(l.id));if(l.mod===5)i=[0,0,3,2,2,4][l.pos];if(l.mod===7)i=10;if(l.mod===9)i=11;if(l.mod===11)i=12;return i>=0?link(`<img alt="" src="${filePic(W[i].img)}"><div class="grow"><small>Aplicação em estúdio</small><strong>${W[i].title}</strong></div>`,'#praticas/'+i,'callout inLesson'):''}
function compareBox(view){return `<section class="box stack" id="compare"><div class="spread"><h3>Comparar imagens</h3><select id="pair" aria-label="Par de imagens">${Object.entries(comps).map(([k,[n]])=>`<option value="${k}" ${k===view?'selected':''}>${n}</option>`).join('')}</select></div><div class="list"><div id="viewer"><div id="basePic"><img alt="" id="baseImg"></div><div id="overPic"><img alt="" id="compareImg"></div><div id="rule"></div><input type="range" aria-label="Divisão das imagens" min="0" max="100" value="50" id="swipe"></div><div class="spread meta"><span id="leftText"></span><span id="rightText"></span></div></div>
 <p id="compareHint" class="sub"></p><div class="row">${act('Sobrepor','opacity','small')}${act('Usar meu render','uploadPic','small')}${act('Restaurar','resetPic','small')}<input hidden type="file" accept="image/png,image/jpeg,image/webp" id="localRender"></div>
 <div id="alignment" class="list" hidden><small>Posicione a segunda imagem. O controle sobre a foto ajusta a divisão ou a opacidade, conforme o modo.</small>${[['zoomPic','Escala',30,250,100],['moveX','Horizontal',-90,90,0],['moveY','Vertical',-90,90,0]].map(([id,t,a,b,c])=>`<label class="row">${t} <input class="grow" type="range" id="${id}" min="${a}" max="${b}" value="${c}"></label>`).join('')}</div>
 <small>Arraste sobre a imagem. Seu render fica apenas nesta página e sai ao mudar de prática ou restaurar. O backup guarda as notas.</small></section>`}
function setupCompare(){
 let opacity=false,base=$('#baseImg'),other=$('#compareImg'),sw=$('#swipe'),viewer=$('#viewer'),pair=$('#pair'),op=$('[data-act="opacity"]');
 function adjust(){
  let t=sw.value;$('#rule').style.left=t+'%';$('#rule').hidden=opacity;
  $('#overPic').style.clipPath=opacity?'none':'inset(0 0 0 '+t+'%)';
  $('#overPic').style.opacity=opacity?t/100:1;
  other.style.transform=`translate(${$('#moveX').value}%,${$('#moveY').value}%) scale(${$('#zoomPic').value/100})`;
  $('#alignment').hidden=!opacity&&!localPic;op.textContent=opacity?'Dividir':'Sobrepor';
  sw.setAttribute('aria-label',opacity?'Opacidade da segunda imagem':'Divisão das imagens');
 }
 function set(){
  let k=pair.value,[,a,b,h]=comps[k],half=a===b;
  viewer.className=(half?'half ':k==='capa'?'source ':k==='argila'?'square ':'')+(localPic?'upload':'');
  base.src=filePic(a);other.src=localPic||filePic(b);
  $('#leftText').textContent=base.alt=half?(a==='animal'?'Argila':'Luz suave'):pics[a];
  $('#rightText').textContent=other.alt=localPic?'Meu render':half?(b==='animal'?'Pelagem':'Luz lateral'):pics[b];
  $('#compareHint').textContent=localPic?'Alinhe dois pontos distantes. Confira um terceiro sem mover a referência. Registre a diferença no caderno.':h;
  $('#zoomPic').value=100;$('#moveX').value=$('#moveY').value=0;sw.value=50;opacity=!!localPic;adjust()
 }
 op.onclick=()=>{opacity=!opacity;sw.value=50;adjust()};
 pair.onchange=set;sw.oninput=adjust;['#zoomPic','#moveX','#moveY'].forEach(id=>$(id).oninput=adjust);
 $('[data-act="uploadPic"]').onclick=()=>$('#localRender').click();
 $('#localRender').onchange=async e=>{let f=e.target.files[0];if(!f)return;e.target.value='';if(!['image/png','image/webp','image/jpeg'].includes(f.type)||f.size>25000000)return notice('Escolha um PNG, JPEG ou WebP até 25 MB.');let u=URL.createObjectURL(f),im=new Image();im.src=u;try{await im.decode();if(!viewer.isConnected){URL.revokeObjectURL(u);return}releaseLocal();localPic=u;set()}catch{URL.revokeObjectURL(u);notice('Não foi possível abrir a imagem.')}}
 $('[data-act="resetPic"]').onclick=()=>{releaseLocal();set()};set()
}
function workThumb(w,i){
 let q=S.practice[i],n=q?.checked.filter(Boolean).length||0;
 return link(`<img loading="lazy" src="${filePic(w.img)}" alt=""><div class="in"><div class="meta"><span class="orange mono">${num(i+1)}</span> · ${w.family}</div><h3>${w.title}</h3><div class="meta">${q?.done?'✓ Revisada':n+' de '+w.steps.length+' etapas'} <i></i> ${w.time}</div>${bar(n,w.steps.length)}</div>`,'#praticas/'+i,'card workCard')
}
function practice(){
 if(!W[idx]){
 main.innerHTML=`<div class="column"><div class="spread">${heading('Oficinas avançadas','Práticas de estúdio','Construa em uma cena vazia, compare com a referência e responda a uma mudança de direção. As horas são estimativas por projeto.')}<div class="meta">${W.filter((_,i)=>S.practice[i]?.done).length} de ${W.length} revisadas</div></div>
 <div class="desk"><div class="column">${compareBox('capa')}</div><div class="column"><div class="list"><div class="tagline">Projeto em destaque</div><h2>A Lia da capa</h2><p>O visual combina planos facetados, tons de pele pintados e luz de recorte. Estude a expressão da capa e reconstrua a personagem com sua própria malha.</p><p class="sub">A ilustração original guia o trabalho. O novo busto editável é uma interpretação em 3D para o plano do rosto. As mechas, o queixo e a perspectiva ainda diferem.</p></div><div class="list">${link('Começar pela semelhança','#praticas/0','btn primary')}${act(ico('video')+'Ver a virada · 3 s','movie','','media/pratica/virada.mp4')}${dl('files/Lia_Retrato.blend','Lia_Retrato.blend')}</div><a href="#caderno" class="link orange">${ico('caderno')} Ver avaliações no Caderno</a></div></div>
 ${projectBanner()}<h2>Projetos de prática</h2><div class="workgrid">${W.map(workThumb).join('')}</div><div class="box list"><h3>Como ler as imagens</h3><p>As capas, a prancha em três vistas, o homem e o cão são ilustrações geradas para orientar o olhar. Os estudos de Lia, máscaras, carro e a virada foram renderizados em 3D. Use as ilustrações para estudar o acabamento. Compare o retrato e a anatomia com referências reais autorizadas.</p></div></div>`;setupCompare();return}
 const w=W[idx],state=S.practice[idx]??={checked:[],ratings:[],note:'',done:false};save();
 let gallery=sets[w.view].split(' ');
 main.innerHTML=`<div class="column"><div class="path">${link('Práticas de estúdio','#praticas')} / ${num(idx+1)} · ${w.family}</div>
 ${heading('Projeto '+num(idx+1)+' · '+w.time,w.title,w.goal)}
 <div class="desk"><div class="column"><div class="list" id="board">${compareBox(w.view)}
 <div class="imagebar">${gallery.map(k=>`<button data-act="zoom" data-val="${filePic(k)}" class="thumb"><img loading="lazy" src="${filePic(k)}" alt=""><small>${pics[k]}</small></button>`).join('')}</div></div>
 ${idx===9?vizLab("cao"):idx<5?vizLab("lia"):""}<div class="panel stack"><h3>Pedido de entrega</h3><p>${w.test[0]}</p><div class="hint"><strong>Mudança de direção</strong>${w.test[1]}</div></div>
 <div class="panel stack"><h3>Revisão da prática</h3><p class="sub">Dê 0 quando faltar prova, 1 se conseguiu com ajuda e 2 quando souber refazer e demonstrar. Os critérios são de autoavaliação. Procure também uma crítica externa. Marque todas as etapas, anote uma evidência e atinja 8/10 sem zeros para registrar a revisão.</p>
 ${criteria.map((c,j)=>`<div class="spread"><span>${c}</span><div class="row score">${[0,1,2].map(n=>`<button aria-label="${c} · ${n}" data-rating="${j}" data-n="${n}">${n}</button>`).join('')}</div></div>`).join('')}
 <label for="evidence">Evidências, revisão e dúvidas</label><textarea id="evidence" placeholder="Arquivo e quadro, alteração pedida, o que falhou e qual teste mostrou a correção…">${esc(state.note)}</textarea><div class="success" id="feedback" aria-live="polite"></div>${act(state.done?'Reabrir prática':'Registrar revisão','completeWork','primary')}<small>Salvo neste navegador. Use o backup do Caderno ao trocar de dispositivo.</small></div>
 </div><aside class="column"><div class="panel list"><h3>Arquivos de estudo</h3>${w.file===null?'<p>Faça a peça do zero com as referências desta prática.</p>':fileLink('files/'+files[w.file]+'.blend')}${idx<=4?act(ico('video')+'Ver a virada','movie','','media/pratica/virada.mp4'):''}${idx===2?fileLink('files/11_Palpebra_AB.blend'):''}
 ${idx===0?dl('media/hero.webp','Capa original')+dl(filePic('vistas'),'Prancha de três vistas'):''}<small>Amplie as miniaturas para baixar as referências.</small></div>
 <div class="list"><div class="spread"><h2>Bancada</h2><small id="howmany"></small></div><div id="completedBar"></div>
 ${w.steps.map(([t,p,h],j)=>`<details class="box" ${j===Math.max(0,w.steps.findIndex((_,q)=>!state.checked[q]))?'open':''}><summary><span class="mono orange" id="tick${j}">${num(j+1)}</span><strong>${t}</strong></summary><div class="inner stack"><p class="read">${rich(p)}</p><div class="tip">${rich(h)}</div><label class="check"><input type="checkbox" data-phase="${j}" ${state.checked[j]?'checked':''}>Fiz e conferi esta etapa</label></div></details>`).join('')}</div>
 <section class="list"><h3>Rever os fundamentos</h3>${w.lessons.map(j=>entry(L[j])).join('')}</section>
 <details class="box"><summary>Referências e professores</summary><div class="inner list">${w.refs.map(ref).join('')}</div></details></aside></div>
 <div class="spread">${link('Todas as práticas','#praticas','btn')}${idx<W.length-1?link('Próxima · '+W[idx+1].title,'#praticas/'+(idx+1),'btn primary'):link('Abrir o Caderno','#caderno','btn primary')}</div></div>`;
 setupCompare();
 const done=$('[data-act="completeWork"]');
 function sync(){
  let n=state.checked.filter(Boolean).length,t=criteria.map((_,i)=>state.ratings[i]||0),sum=t.reduce((a,b)=>a+b,0),ready=n===w.steps.length&&sum>=8&&!t.includes(0)&&state.note.trim();
  if(!ready)state.done=false;
  $('#howmany').textContent=n+' de '+w.steps.length;$('#completedBar').innerHTML=bar(n,w.steps.length);
  w.steps.forEach((_,j)=>$('#tick'+j).textContent=state.checked[j]?'✓':num(j+1));
  document.querySelectorAll('[data-rating]').forEach(el=>{let on=t[+el.dataset.rating]===+el.dataset.n;el.classList.toggle('selected',on);el.setAttribute('aria-pressed',on)});
  done.disabled=!ready;done.textContent=state.done?'Reabrir prática':'Registrar revisão';
  $('#feedback').textContent=sum+'/10 · '+(state.done?'Revisão registrada. Agora experimente outra situação.':n<w.steps.length?'Conclua as etapas da bancada.':t.includes(0)?'Falta comprovar '+criteria[t.indexOf(0)].toLowerCase()+'.':sum<8?'Refaça a parte menos segura até atingir 8, sem zeros.':!ready?'Anote pelo menos uma evidência do trabalho.':'Você pode registrar a revisão.');save()
 }
 document.querySelectorAll('[data-phase]').forEach(el=>el.onchange=()=>{state.checked[+el.dataset.phase]=el.checked;sync()});
 document.querySelectorAll('[data-rating]').forEach(el=>el.onclick=()=>{state.ratings[+el.dataset.rating]=+el.dataset.n;sync()});
 $('#evidence').oninput=e=>{state.note=e.target.value;sync()};done.onclick=()=>{state.done=!state.done;sync()};sync()
}



// Guia expandido. O progresso das aulas e o backup anterior continuam válidos.
const academyGroups=[
 ['Fundamentos',0,6,80],['Modelagem de objetos',7,18,100],['Anatomia e escultura',27,40,180],
 ['Topologia e texturização',41,45,160],['Rigging e deformação',46,53,160],['Animação',59,70,200],
 ['Simulações',71,74,100],['Produção cinematográfica',75,83,120],['Portfólio',84,85,100]
];
const deepen={0:[86],1:[86,87,88,89,90],2:[90,96,109,110,111],3:[106],4:[91,92,93,94,95],5:[91,92,97,98,99],6:[101,102,103,104],7:[95,101,103],8:[105,106],9:[107,108],10:[100,111,112,113,114],11:[112,115,116]};
// A lista abaixo usa IDs reais de aulas, definidos pela sequência do JSON.
const glossary=[
 ['Malha (mesh)','Vértices, arestas e faces formando uma superfície. Em Edit Mode altere a geometria, em Object Mode a transformação do objeto.'],
 ['Topologia','A organização e conexão de vértices, arestas e faces. Avalie o fluxo onde a malha vai dobrar e a forma resultante da subdivisão.'],
 ['Edge loop','Caminho contínuo de arestas, típico em quad meshes. Um anel perto de uma abertura permite controlar o fechamento e a transição.'],
 ['Polo','Vértice com número de arestas diferente de quatro em topo quad regular. Ele pode redirecionar loops; teste sua posição em área curva ou deformável.'],
 ['Non-manifold','Arestas/vértices com conectividade que pode não representar uma superfície regular fechada. Uma borda aberta pode ser proposital, como em uma folha.'],
 ['Normais','Direções perpendiculares à superfície que influenciam sombreamento e orientação. Face Orientation ajuda a identificar faces invertidas.'],
 ['SubD','Subdivisão que refina e suaviza a malha de controle. Arestas de suporte e creases ajudam a controlar curvatura.'],
 ['Retopologia','Reconstruir conectividade de uma escultura em nova malha para UV, deformação ou otimização.'],
 ['UV','Coordenadas 2D que mapeiam textura à superfície. Costuras definem ilhas abertas para pintura e bake.'],
 ['PBR','Materiais baseados em comportamento de luz, com parâmetros como cor, metalicidade e rugosidade.'],
 ['SSS','Dispersão subsuperficial, relevante em pele, cera e outros materiais translúcidos. Depende de escala, espessura e shader.'],
 ['Normal map','Mapa que altera normais usadas no sombreamento. Não acrescenta volume à silhueta.'],
 ['Weight Paint','Pintura de influência dos grupos de vértices; pesos determinam relação com ossos deformadores.'],
 ['IK / FK','Cinemática inversa usa alvo para resolver cadeia; direta gira juntas em sequência. Ambos permitem controle artístico.'],
 ['Shape key','Forma alternativa por vértices com a mesma topologia; útil para expressão, correção de pose e volume.'],
 ['Driver','Relação de uma propriedade com outra variável. Útil para ligar ângulo de osso e intensidade de corretivo.'],
 ['FACS','Sistema de codificação de ações faciais observáveis; pode orientar controles de expressão sem diagnosticar emoções.'],
 ['Cache / Bake','O cache guarda resultado calculado, como simulação. Bake também significa transferir informações para textura.'],
 ['LOD','Níveis de detalhe conforme tamanho na tela, distância e orçamento. Preserve silhueta e detalhes relevantes.'],
 ['Playblast','Prévia de animação sem render definitivo para avaliar poses, arcos, tempo e enquadramento.'],
 ['Cryptomatte','Passe para selecionar objetos ou materiais na composição e aplicar correções isoladas.'],
 ['AgX','Transformação de visualização para mapear cores e altas luzes. Não é a cor física do material.'],
 ['Asset / shot','Asset é peça reutilizável; shot é trecho de produção com câmera, ação e intervalo de quadros.']
];
function academy(){
 main.innerHTML=`<div class="column">
 ${heading('Formação profissional','Plano de formação','Comece sem experiência. Faça um projeto novo, traga evidência e revise. A trilha ampliada preserva as aulas e seu progresso anterior.')}
 ${productionBanner()}${projectBanner()}
 <section class="panel stack"><h2>Comece hoje · primeira semana</h2><p>Use o Blender 4.5 LTS com as teclas padrão. Sessões de 25–60 minutos em dias úteis e uma prática maior quando tiver tempo. Não precisa comprar curso ou add-on antes de começar.</p>
 <div class="list">${[['Dia 1','Navegue, salve e empilhe três caixas',0],['Dia 2','Mover, girar, escalar',1],['Dia 3','Construa o primeiro banco',2],['Dia 4','Cor e primeira imagem',3],['Dia 5','Refaça o banco sem guia e altere altura',2],['Dia 6','Cadeira com suas medidas',4],['Dia 7','Revisão de memória e anote um erro',0]].map(([d,t,id])=>link('<span class="mono">'+d+'</span><span class="grow">'+t+'</span><small>'+L[id].title+'</small>','#aula/'+id,'entry')).join('')}</div>
 <div class="row">${link(ico('play',16,true)+'Iniciar ou retomar','#aula/'+resume(),'btn primary')}${link('Treino de atalhos','#atalhos','btn')}</div>
 <details class="tip"><summary>Projeto da semana · um canto do Mercado Lua</summary>
 <div class="list"><p>Guarde os arquivos de cada dia. Para a entrega, crie mercado_semana01.blend. Use File › Append, abra cada arquivo e entre em Collection para trazer só os móveis. Use o banco, a mesa como balcão e uma caixa sobre ele. Se trouxer uma cópia das caixas da aula 1, reduza o tamanho antes de posicioná-la.</p>
 <p>Confira os apoios em vista frontal. Fotografe o canto pela câmera, salve um PNG e depois mude a composição sem rever a aula. Compare os dois enquadramentos a uma distância de braço. Qual mostra melhor onde a Lia trabalharia?</p>
 ${link('Medidas do balcão · aula 6','#aula/5','link orange')}</div></details></section>
 <section class="panel stack"><div class="spread"><h2>Meta de prática · 1.200 h</h2><small>Estimativa total, não garantia de domínio</small></div><p>As aulas guiadas somam ${Math.round(L.reduce((a,l)=>a+l.mins,0)/60)} h estimadas. Complete o restante com reconstruções independentes, variações, estudos de vida real e projetos, ajustando o ritmo ao seu trabalho.</p>
 ${academyGroups.map(([t,from,to,h])=>`<div class="list"><div class="spread"><strong>${t}</strong><small>${h} h</small></div>${bar(h,200)}${link('Rever fundamentos','#aula/'+from,'link orange')}</div>`).join('')}
 <p class="sub">Tente 5–10 h por semana; 1.200 h representam aproximadamente 2,3–4,6 anos nessa cadência. A evolução não depende de completar horas fixas.</p></section>
 <section class="panel stack"><h2>Aprofundamentos por competência</h2><p>Use depois dos módulos introdutórios correspondentes. Aulas de ANATOMIA, PBR, RIG e CINEMA incluem testes e critérios de saída.</p><div class="grid">${M.slice(12).map((m,i)=>link(cover(i+12)+`<div class="in"><h3>${m.name}</h3><p>${m.goal}</p><small>${group(i+12).length} aulas · ${m.level}</small></div>`,'#aulas/'+(i+12),'card')).join('')}</div></section>
 <section class="panel stack"><div class="spread"><h2>Bancada interativa de malha</h2><small>Geometria extraída do .blend</small></div>
 <p>Compare o cilindro sem suporte e com suporte. Depois abra os três defeitos do laboratório. Arraste o modelo com mouse ou toque e use os controles de rotação por teclado.</p>
 ${benchHTML()}
 <details class="box"><summary>Revelar diagnóstico</summary><div class="inner list"><p>C apresenta uma abertura. D tem pontos duplicados e uma face sobreposta. E tem uma face orientada ao contrário. Uma renderização pode ocultar esses defeitos: prove a causa no Blender com as ferramentas adequadas.</p><p>A falta de suporte do cilindro A arredonda as bordas; B mantém melhor a superfície das tampas. Não existe uma topologia única para todos os objetos.</p></div></details>
 ${dl('files/17_Diagnostico_malha.blend','Abrir bancada no Blender')}${link('Aula completa de diagnóstico','#aula/86','btn primary')}</section>
 <section class="panel stack"><h2>Desafios para recuperar de memória</h2><p>Ao concluir o conteúdo correspondente, faça um desafio sem abrir o projeto anterior. Se falhar, revise uma técnica e tente de novo após dois dias. Registre a evidência no Caderno.</p>
 ${[['Banco mais alto e estreito',2],['Porta girando ao contrário',6],['Uma superfície com contorno controlado',87],['Reconstrução de outro rosto',91],['Cotovelo flexionado e torcido',102],['Material em outra iluminação',100],['Uma nova rua e plano de suspense',109],['Curta autoral independente',116]].map(([t,n])=>link('<span class="grow">'+t+'</span><small>Aula '+(n+1)+'</small>','#aula/'+n,'entry')).join('')}</section>
 <section class="panel stack"><h2>Glossário de 3D</h2><input type="search" id="glossQuery" placeholder="Buscar termos" aria-label="Buscar no glossário"><div id="glossList" class="twocol"></div></section>
 <section class="panel stack"><h2>Bibliografia e critérios de domínio</h2><p>As referências especializadas incluem documentação técnica, livros, programas de formação, artigos e vídeos de estúdios. Livros e cursos pagos são opcionais; a pesquisa utilizou descrições e conteúdos públicos disponíveis, sem redistribuir os materiais.</p><div class="row">${dl('files/PESQUISA.md','Plano e pesquisa curricular')}${link('Biblioteca completa','#biblioteca','btn')}</div></section>
 </div>`;
 function glossaryFilter(){const q=norm($('#glossQuery').value);$('#glossList').innerHTML=glossary.filter(a=>norm(a.join(' ')).includes(q)).map(([t,d])=>'<div class="box list"><strong>'+esc(t)+'</strong><p>'+esc(d)+'</p></div>').join('')||empty}
 $('#glossQuery').oninput=glossaryFilter;glossaryFilter();meshViewer();
}
// A bancada da Academia e os passos de diagnóstico usam a mesma geometria.
const meshCases = [
 ['A_Sem_suporte','A · Sem suporte','Alterne entre controle e subdivisão. Observe o arredondamento das tampas.'],
 ['B_Com_suporte','B · Com suporte','Compare com A no mesmo ângulo. Os anéis próximos das tampas preservam o contorno.'],
 ['C_NAO_MANIFOLD_abertura','C · Abertura','Veja o topo. Fechar a abertura com F acrescenta uma face e preserva os oito vértices.'],
 ['D_FACE_DUPLICADA','D · Face sobreposta','Olhe por baixo. A cópia da base ocupa o mesmo lugar. Após unir os quatro pares, elimine a face extra se necessário.'],
 ['E_NORMAL_INVERTIDA','E · Normal invertida','Observe a face frontal. Recalcular as normais com Shift+N muda a orientação sem alterar as contagens.']
];
function lessonBench(id,step){
 if(id===86)return [2,2,3,4,2,2][step];
 if(id===87&&step<3)return step===0?0:1;
 return undefined;
}
function benchHTML(start=0){
 return `<div class="meshBench list">
 <div class="row filters"><label for="modelChoice">Peça</label><select id="modelChoice">${meshCases.map(([id,title],i)=>`<option value="${id}" ${i===start?'selected':''}>${title}</option>`).join('')}</select>
 <label class="check"><input id="meshWire" type="checkbox" checked> Arestas</label></div>
 <div class="meshTabs" role="group" aria-label="Comparar sem mudar a rotação"><button type="button" id="meshBefore" aria-pressed="true">Original</button><button type="button" id="meshAfter" aria-pressed="false">Resultado</button></div>
 <canvas id="meshCanvas" width="900" height="480" tabindex="0" aria-label="Malha em 3D. Arraste ou use as setas para rotacionar."></canvas>
 <div class="spread"><small aria-live="polite" id="meshStats">Carregando malha…</small><button type="button" class="small" id="meshReset">Restaurar rotação</button></div>
 <div id="meshHint" class="tip"></div><small>Arraste ou use as setas. Os estados corrigidos de C, D e E são simulações locais. O arquivo .blend permanece intacto.</small>
 </div>`;
}
// Nos três cubos de estudo os oito primeiros pontos são os cantos em ordem.
// Uma única referência fechada permite conferir contagem, oclusão e orientação.
function cubeTarget(control){
 const v=control.v.slice(0,8);
 const f=[[3,2,1,0],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]];
 const e=[];
 for(let i=0;i<4;i++)e.push([i,(i+1)%4],[i+4,(i+1)%4+4],[i,i+4]);
 return {v,f,e};
}
let meshRequest;
function loadMeshes(){
 if(location.protocol==='file:')return Promise.resolve(localMeshes);
 if(!meshRequest)meshRequest=fetch('media/academia/malhas.json').then(r=>{
  if(!r.ok)throw Error('malhas.json');
  return r.json();
 }).catch(error=>{meshRequest=null;throw error});
 return meshRequest;
}
function meshViewer(){
 const c=$('#meshCanvas');
 if(!c)return;
 const model=$('#modelChoice'),wire=$('#meshWire'),stats=$('#meshStats'),hint=$('#meshHint');
 const before=$('#meshBefore'),after=$('#meshAfter'),reset=$('#meshReset');
 const ctx=c.getContext?.('2d');
 let data,drag,yaw,pitch,result=false,frame;
 const current=()=>meshCases.findIndex(([id])=>id===model.value);
 function fail(){
  if(!c.isConnected)return;
  stats.textContent='Prévia indisponível. Abra o laboratório .blend nos materiais.';
  for(const item of [model,wire,before,after,reset])item.disabled=true;
 }
 if(!ctx){fail();return}
 function draw(){
  frame=null;
  if(!data||!c.isConnected)return;
  const i=current(),item=data[model.value],defect=i>=2;
  const m=result?(item.surface||cubeTarget(item.control)):item.control;
  const ca=Math.cos(yaw),sa=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),s=c.height*.33;
  // Profundidade positiva para longe. Um ângulo positivo revela a tampa.
  const pos=m.v.map(([x,y,z])=>{
   const px=x*ca-y*sa,py=x*sa+y*ca;
   return [c.width/2+px*s,c.height/2-(z*cp+py*sp)*s,py*cp-z*sp];
  });
  ctx.fillStyle='#161b20';ctx.fillRect(0,0,c.width,c.height);
  const faces=m.f.map((f,index)=>({f,index,d:f.reduce((a,k)=>a+pos[k][2],0)/f.length})).sort((a,b)=>b.d-a.d||a.index-b.index);
  for(const {f,index} of faces){
   const [a,b,d]=f.map(k=>pos[k]);
   if(!d)continue;
   const front=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])<0;
   const duplicate=i===3&&!result&&index===6;
   ctx.beginPath();
   f.forEach((k,j)=>j?ctx.lineTo(pos[k][0],pos[k][1]):ctx.moveTo(pos[k][0],pos[k][1]));
   ctx.closePath();
   ctx.fillStyle=duplicate?'#c37631':i===4?(front?'#3c75cc':'#dc4747'):(front?'#557d8d':'#253b48');
   ctx.fill();
   if(wire.checked){ctx.strokeStyle='#b6d5df';ctx.lineWidth=(result&&!defect) ? 0.45 : 1.35;ctx.stroke()}
  }
  const counts=m.v.length+' vértices · '+m.e.length+' arestas · '+m.f.length+' faces';
  if(stats.textContent!==counts)stats.textContent=counts;
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 function select(show){
  result=show;
  const i=current(),defect=i>=2;
  before.textContent=defect?'Antes':'Controle';
  after.textContent=defect?'Após a correção':'Subdivisão';
  before.setAttribute('aria-pressed',String(!show));after.setAttribute('aria-pressed',String(show));
  hint.textContent=meshCases[i][2]+(i===3&&!show?' Laranja indica a cópia.':i===4?' Azul indica frente e vermelho indica verso.':'');
  schedule();
 }
 function orient(){yaw=.55;pitch=current()===3?-.55:.52;schedule()}
 model.onchange=()=>{orient();select(false)};
 before.onclick=()=>select(false);after.onclick=()=>select(true);
 wire.onchange=schedule;reset.onclick=orient;
 c.onpointerdown=e=>{drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{
  if(!drag)return;
  yaw+=(e.clientX-drag[0])*.012;
  pitch=Math.max(-1.45,Math.min(1.45,pitch+(e.clientY-drag[1])*.012));
  drag=[e.clientX,e.clientY];schedule();
 };
 c.onpointerup=c.onpointercancel=c.onlostpointercapture=()=>drag=null;
 c.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  if(e.key==='ArrowLeft')yaw-=.15;
  if(e.key==='ArrowRight')yaw+=.15;
  if(e.key==='ArrowUp')pitch=Math.min(1.45,pitch+.15);
  if(e.key==='ArrowDown')pitch=Math.max(-1.45,pitch-.15);
  schedule();
 };
 model.onchange();
 loadMeshes().then(d=>{if(c.isConnected){data=d;schedule()}}).catch(fail);
}
function academyLinks(l){const ids=(l.mod<12?deepen[l.mod]||[]:[]).filter(n=>L[n]);return l.pos===group(l.mod).length-1&&ids.length?`<section class="box stack"><h3>Próximo nível deste tema</h3><p>Depois da entrega do módulo, abra estas aulas para aprofundar a técnica.</p>${ids.map(n=>entry(L[n])).join('')}</section>`:''}

init().catch(e=>{console.error(e);main.innerHTML='<div class="panel stack"><h1>Não foi possível abrir a trilha</h1><p>Recarregue a página para tentar novamente.</p><a class="btn" href="./">Tentar novamente</a></div>'});
