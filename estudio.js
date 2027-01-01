'use strict';
// IDs dos projetos seguem os módulos. O Caderno guarda só texto, datas e notas.
const routes=[
 ['Percurso completo',projects.map((_,i)=>i)],
 ['Objetos e ambientes',[0,1,2,12,14,16,10,11,17]],
 ['Personagens e criaturas',[0,4,5,13,14,6,7,15,17]],
 ['Rig e animação',[0,3,4,6,8,9,15,11,17]],
 ['Direção e finalização',[0,2,3,8,10,11,16,17]]
];
const phases=['Primeira entrega','Mudança de direção','Outro problema','Crítica externa'];
const fieldNames=['source','time','why','a','b','c','review','response','recheck'];
const textKeys=['a','b','c'];
const evidenceLabels=['Versão e arquivo','Tempo e escopo','Decisão e teste','A','B','C','Crítica recebida','Resposta à crítica','Verificação final'];
const written=x=>typeof x==='string'&&x.trim().length>0;
const studioDate=t=>new Date(t).toLocaleDateString('pt-BR');
const studioDelay=i=>(i===17?14:7)*day;
const projectAt=(i)=>S.studio[i]||{draft:{},log:[]};
const newUrl=i=>'#estudio/'+i;
function cycleLog(r){
 let start=r.log.length;
 while(start>0&&!r.log[start-1].newCycle)start--;
 return r.log.slice(start);
}
const latest=(r,k)=>cycleLog(r).reverse().find(a=>a.phase===k&&a.ok);
const datesOk=n=>Number.isSafeInteger(n)&&n>0&&n<8640000000000000;
function studioPhase(r){
 for(let j=0;j<4;j++)if(!latest(r,j))return j;
 return 4;
}
function studioClean(v={}){
 const clean={};
 for(let k of fieldNames)if(typeof v?.[k]==='string')clean[k]=v[k].slice(0,1600);
 clean.marks=textKeys.map((_,i)=>[0,1,2].includes(v?.marks?.[i])?v.marks[i]:null);
 return clean;
}
function missingStudio(r,phase,d){
 if(phase===3){
  if(!written(d.review))return 'Registre a observação de alguém que viu o trabalho.';
  if(!written(d.response))return 'Explique como respondeu à crítica.';
  if(!written(d.recheck))return 'Indique qual teste mostrou o efeito da decisão.';
  return '';
 }
 if(!written(d.source))return 'Identifique o arquivo e a versão.';
 if(cycleLog(r).some(v=>v.ok&&v.phase<phase&&norm(v.source.trim())===norm(d.source.trim())))return 'Identifique a nova versão para preservar o trabalho anterior.';
 if(!written(d.time))return 'Compare o tempo previsto com o tempo real.';
 if(!written(d.why))return 'Registre uma decisão e seu efeito.';
 for(let j=0;j<3;j++){
  if(d.marks?.[j]==null)return 'Avalie o teste '+(j+1)+'.';
  if(!written(d[textKeys[j]]))return 'Anote a evidência ou dificuldade no teste '+(j+1)+'.';
 }
 return '';
}
function studioAccept(r,k,d,t,i){
 if(k>=4||missingStudio(r,k,d))return false;
 const ok=k===3||d.marks.every(n=>n===2);
 const early=k===2&&t<latest(r,1).at+studioDelay(i);
 r.log.push({...d,at:t,phase:k,ok,early});
 r.draft=ok?{}:{...d,marks:[]};
 return true;
}
function safeStudio(src){
 const result={};
 projects.forEach((_,i)=>{
  const record=src?.[i];
  if(!record||!Array.isArray(record.log))return;
  const r={log:[],draft:{}};
  for(const item of record.log){
   if(!datesOk(item?.at)||item.phase!==studioPhase(r))continue;
   if(studioAccept(r,item.phase,studioClean(item),item.at,i)&&item.phase===3&&item.newCycle===true)r.log.at(-1).newCycle=true;
  }
  r.draft=studioClean(record.draft);
  r.pending=typeof record.pending==='string'?record.pending.slice(0,1000):'';
  r.reviews=[];
  for(const attempt of Array.isArray(record.reviews)?record.reviews:[]){
   if(datesOk(attempt?.at)&&written(attempt.note)&&typeof attempt.ok==='boolean'){
    r.reviews.push({at:attempt.at,note:attempt.note.slice(0,1000),ok:attempt.ok});
   }
  }
  result[i]=r;
 });
 return result;
}
function projectState(i){
 const r=projectAt(i),k=studioPhase(r),last=r.log.at(-1),due=(latest(r,1)?.at||0)+studioDelay(i);
 if(k===4)return 'Crítica registrada';
 if(last&&!last.ok)return 'Rever teste '+(1+last.marks.findIndex(n=>n!==2));
 if(k===2)return due>Date.now()?'Retomar em '+studioDate(due):'Refazer sem guia';
 if(!k&&!Object.values(r.draft).some(written))return 'Começar';
 return phases[k];
}
function studioCounts(){
 const k=projects.map((_,i)=>studioPhase(projectAt(i)));
 return [1,2,3,4].map(n=>k.filter(j=>j>=n).length);
}
function studioSummary(){
 const vals=studioCounts();
 return '<div class="st-metrics">'+['Primeiras versões','Revisões','Novos problemas','Críticas externas'].map((t,j)=>'<div><b>'+vals[j]+'</b><small>'+t+'</small></div>').join('')+'</div>';
}
function projectBanner(i){
 if(i===undefined)return link('<img src="media/banco-revisado.webp" alt=""><img src="media/pratica/topologia.webp" alt=""><div class="grow"><strong>Estúdio · projetos autorais</strong><span>18 pedidos de produção com revisão, novo desafio e crítica externa</span></div><b>Abrir estúdio</b>','#estudio','callout');
 const p=projects[i];
 return link('<img src="'+p.image+'" alt=""><div class="grow"><small>Projeto autoral · módulo '+num(i+1)+'</small><strong>'+p.title+'</strong><span>'+projectState(i)+'</span></div><b>Abrir projeto</b>',newUrl(i),'callout inLesson');
}
function studioNotebook(){
 const opened=projects.map((p,i)=>({p,i,r:projectAt(i)})).filter(({r})=>r.log.length||Object.values(r.draft).some(written));
 return '<section class="panel stack"><div class="spread"><h2>Projetos autorais</h2>'+link('Abrir estúdio','#estudio','btn small')+'</div>'+studioSummary()+
 (opened.length?opened.map(({p,i})=>link('<span class="mono">'+num(i+1)+'</span><span class="grow">'+p.title+'</span><small>'+projectState(i)+'</small>',newUrl(i),'entry')).join(''):'<p>Faça um projeto em uma cena vazia e registre como resolveu os problemas. As aulas têm um contador separado.</p>')+'</section>';
}
function studioText(i){
 const p=projects[i],r=projectAt(i);
 if(!r.log.length&&!Object.values(r.draft).some(written))return '';
 const lines=['ESTÚDIO '+num(i+1)+' · '+p.title,'Diário de trabalho preenchido pelo aluno. Arquivos de produção guardados à parte.',p.brief];
 const snapshots=[...r.log];
 if(Object.values(r.draft).some(written))snapshots.push({...r.draft,phase:studioPhase(r)});
 snapshots.forEach((d,u)=>{
  lines.push('',(u+1)+' · '+phases[d.phase]+' · '+(d.at?studioDate(d.at)+(d.ok?' · Registrado':' · Refazer'):'Rascunho'));
  if(d.phase===1)lines.push(p.change);
  if(d.phase===2)lines.push(p.transfer,d.early?'Treino antecipado. O intervalo de retenção não foi testado.':'Teste após o intervalo sugerido.');
  fieldNames.forEach((k,j)=>{
   if(!written(d[k]))return;
   const x=textKeys.indexOf(k);
   lines.push((x<0?evidenceLabels[j]:p.tests[x].name+' · '+(d.marks?.[x]??'–')+'/2')+' — '+d[k]);
  });
 });
 if(r.reviews?.length)lines.push('','Retomada de 30 dias',monthTasks[i],...r.reviews.map(a=>studioDate(a.at)+' · '+(a.ok?'Sem guia':'Retomar')+' — '+a.note));
 if(written(r.pending))lines.push('Em andamento — '+r.pending);
 return lines.join('\n')+'\n\n';
}
function studioAllText(){return projects.map((_,i)=>studioText(i)).join('')}
function studioHome(){
 const i=S.route||0;
 main.innerHTML=`<div class="column st">
 <section class="st-lead"><div class="stack"><div class="tagline">Estúdio · 18 projetos</div><h1>O que você consegue fazer sozinho?</h1><p>Escolha um pedido, faça a primeira versão no Blender e só então abra a mudança de direção. Depois resolva um problema diferente, sem a receita da aula.</p>
 <div class="row">${link('Abrir primeiro projeto',newUrl(0),'btn primary')}${link('Ver meu caderno','#caderno','btn')}</div></div></section>
 ${studioSummary()}
 <div class="spread"><h2>Escolha um percurso</h2><select id="route" aria-label="Percurso">${routes.map(([s],j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+s+'</option>').join('')}</select></div>
 <p class="sub">Os percursos sugerem uma ordem de trabalho. Trocar de foco preserva todos os registros. Os números acima abrangem os 18 projetos.</p>
 <div class="st-grid">${routes[i][1].map((id,j)=>{
 const p=projects[id],k=studioPhase(projectAt(id));
 return link(`<img src="${p.image}" alt="" loading="lazy"><div class="in list"><small class="mono">MÓDULO ${num(id+1)} · ${num(j+1)}/${routes[i][1].length}</small><h3>${p.title}</h3><p class="sub">${M[id].name}</p>${bar(k,4)}<strong class="${k===4?'done':'orange'}">${projectState(id)} →</strong></div>`,newUrl(id),'card');
 }).join('')}</div>
 <div class="box list"><h3>Como usar os resultados</h3><p>Escolha três trabalhos que mostrem decisões diferentes. Para cada um, guarde a primeira versão, a versão corrigida, uma imagem da malha ou uma prévia do movimento e uma nota sobre a sua contribuição. Peça a um artista que tente reproduzir a entrega e aponte a falha de maior impacto.</p><small>Os registros são seus. O curso não inspeciona arquivos automaticamente, não envia seu trabalho e não emite certificação.</small>
 <div class="row">${dl("files/Atelie-3D-Diagnostico.pdf","Guia de avaliação · PDF")}</div></div></div>`;
 $('#route').onchange=e=>{S.route=Number(e.target.value);save();studioHome();$('#route').focus({preventScroll:true})};
}
function studioLab(){
 return `<details class="box" id="benchLab"><summary>Oficina de diagnóstico · dois pés fora do lugar</summary><div class="inner stack">
 <img class="st-photo" src="media/banco-oficina.webp" alt="Banco com duas falhas intencionais nos apoios dianteiros. Render do arquivo de treino.">
 <p>Treino separado do projeto. O tampo deste banco fica a 45 cm do chão e tem 4 cm de espessura. Os quatro pés deveriam tocar o chão e a parte inferior do tampo. Só dois precisam de conserto. Descubra quais e por quê.</p>
 ${dl('files/Banco_Oficina.blend','Abrir exercício · .blend')}
 <p>Abra uma cópia. Selecione cada pé em modo Objeto e confira o painel Item da barra lateral (N). A origem está no centro. Calcule a base subtraindo metade da altura da posição Z e o topo somando essa metade. Anote os quatro pares de medidas.</p>
 <label class="list">Como corrigir a peça Perna?<select id="benchA"><option value="">Escolha após medir</option><option value="1">Só deslocar</option><option value="2">Alterar comprimento e centro</option><option value="3">Deixar como está</option></select></label>
 <label class="list">E a peça Perna.001?<select id="benchB"><option value="">Escolha após medir</option><option value="1">Só deslocar</option><option value="2">Alterar comprimento e centro</option><option value="3">Deixar como está</option></select></label>
 <button id="benchCheck">Conferir raciocínio</button><p id="benchResult" role="status"></p>
 <details class="tip"><summary>Comparar depois de tentar</summary><p>Perna mede 37,5 cm e vai de 3,5 a 41 cm. Preserve o topo, ajuste a dimensão Z para 0,41 m e a posição Z para 0,205 m. Perna.001 mede 41 cm e vai de −2,5 a 38,5 cm. Suba somente a posição em 0,025 m. Agora todas devem ir de 0 a 41 cm. Compare a frente, o perfil e a câmera.</p>
 <img class="st-photo" src="media/banco-revisado.webp" alt="Versão de referência renderizada com os quatro apoios ajustados.">
 <p>Para uma checagem opcional, instale o complemento de inspeção da aula 3. Selecione o tampo e os quatro pés. Em N › Ateliê › Conferir os quatro apoios, escolha o teste Oficina e confira os resultados. Mantenha os eixos do banco alinhados aos da cena.</p></details>
 </div></details>`;
}
function linkBench(){
 if(!$('#benchCheck'))return;
 $('#benchCheck').onclick=()=>{
 const a=$('#benchA').value,b=$('#benchB').value;
 $('#benchResult').textContent=(!a||!b)?'Escolha uma ação para cada peça.':a!=='2'?'Se você só deslocar Perna até o piso, onde ficará a outra ponta? Compare o comprimento com o vão disponível.':b!=='1'?'Compare os dois limites de Perna.001 com as posições desejadas. Os dois erram pela mesma distância?':'Diagnóstico correto. Teste o ajuste na cena e confirme os quatro contatos com o piso e o tampo. A resposta aqui só verifica a escolha.';
 };
}
function studioReviewPrompt(i){
 const p=projects[i],r=projectAt(i),k=studioPhase(r);
 const tasks=[p.brief,p.change,p.transfer];
 const items=cycleLog(r).filter(a=>a.ok&&a.phase<3);
 return ['FICHA DE CRÍTICA · '+p.title,'Objetivo da revisão — confira se outra pessoa consegue reproduzir a entrega e se a solução funciona em condições novas.',
 'Arquivos a incluir — cenas editáveis, imagens ou vídeo do resultado e comparações das versões. Separe o que foi criado pelo aluno do que veio de terceiros.',
 ...items.map(a=>'\n'+phases[a.phase]+' · '+a.source+'\n'+tasks[a.phase]),!k?'\n'+p.brief:'',
 '\nAntes de ler a autoavaliação, abra os arquivos e anote o que vê. Use 0 para falha ou ausência de prova, 1 para resultado parcial e 2 para resultado reproduzível.',
 ...p.tests.map((t,j)=>'\n'+(j+1)+' · '+t.name+'\n'+t.check+'\nNota ___ / 2     Arquivo, vista ou quadro ____________________\nObservação e teste a repetir ____________________________________'),
 '\nQual alteração teria mais impacto? O que deve ser preservado?','Qual é o primeiro ponto que impede o uso em outra cena?','Nova versão examinada _______________________   Data ______________','Resultado do reteste e pendências ____________________________________'].join('\n');
}
function studioForm(i,r,k,p){
 if(k===4)return `<section class="panel stack"><h2>Crítica registrada</h2><p>Compare a primeira entrega e o novo problema no histórico. Para o portfólio, selecione o recorte que melhor explica uma decisão, o erro e o resultado do reteste.</p>
 <button id="again">Começar outro ciclo e manter o histórico</button></section>`;
 const v=r.draft;
 const field=(name,label,help,short=false)=>`<label class="list"><strong>${label}</strong>${short?`<input data-key="${name}" value="${esc(v[name])}" placeholder="${esc(help)}" maxlength="1600">`:`<textarea data-key="${name}" placeholder="${esc(help)}" maxlength="1600" rows="3">${esc(v[name])}</textarea>`}</label>`;
 return `<form class="stack" id="st-form">
 ${k!==3?`<section class="panel stack"><h2>Registre a versão</h2>
 ${field('source','Arquivo e versão','Ex. ' + (k===0?'estudo_v01.blend':k===1?'estudo_v02.blend':'novo_projeto_v01.blend'),true)}
 ${field('time','Prazo previsto e tempo real','Ex. 90 min previstos, 110 min usados. Simplifiquei o fundo.',true)}
 ${field('why',k===1?'O que mudou e o que você preservou?':k===2?'Qual decisão mudou com o novo pedido?':'Que decisão mais afetou o resultado?','Descreva uma escolha, a alternativa descartada e o teste que fez.')}
 </section>
 <div class="list"><h2>Teste no Blender</h2><p class="sub">Marque 0 se faltou prova ou o resultado falhou, 1 se precisou de orientação ou ainda há um defeito, 2 se resolveu e consegue repetir sem receita. Registre o que viu em cada teste.</p></div>
 ${p.tests.map((t,j)=>`<section class="panel stack">
 <div class="spread"><h3>${num(j+1)} · ${t.name}</h3><div class="row score" role="group" aria-label="${t.name}">${[0,1,2].map(n=>`<button type="button" aria-label="${t.name} · ${n}" class="${v.marks?.[j]===n?'selected':''}" data-testid="${j}" data-grade="${n}" aria-pressed="${v.marks?.[j]===n}">${n}</button>`).join('')}</div></div>
 <p>${t.check}</p>
 ${field(textKeys[j],'Evidência do teste '+(j+1),'Indique a vista ou o quadro, o que observou e o que ainda falha.')}
 <details class="tip" id="remedy${j}"><summary>Como investigar uma falha</summary><div class="list"><p>${t.drill}</p>${link('Aula '+num(t.lesson+1)+' · '+esc(L[t.lesson].title),'#aula/'+t.lesson,'link orange')}<small>Feche a orientação e tente de novo em outra parte da peça ou em outro quadro.</small></div></details></section>`).join('')}`:
 `<section class="panel stack"><h2>Converse com um revisor</h2><p>Mostre o trabalho a alguém da área sem antecipar suas notas. Peça um exemplo localizado do defeito que mais atrapalha e combine um reteste. Sem uma segunda opinião, deixe esta etapa em aberto e siga para outro projeto.</p>
 ${field('review','O que a outra pessoa identificou?','Função do revisor, observação e localização do problema. Evite dados pessoais.')}
 ${field('response','Como você respondeu?','O que aceitou ou contestou, qual foi a razão e o que mudou na nova versão.')}
 ${field('recheck','Qual foi o resultado do reteste?','Versão, quadro ou medida e retorno do revisor sobre a correção.')}
 </section>`}
 <section class="box list"><p role="status" id="st-status"></p><button class="primary" type="submit" id="st-submit">Registrar</button><small id="st-saved">O Caderno salva os textos neste navegador. Guarde as cenas e os vídeos separadamente.</small></section>
 </form>`;
}
function studioProject(){
 if(!projects[idx]){studioHome();return}
 const i=idx,p=projects[i],r=projectAt(i),k=studioPhase(r),v=r.draft;
 const base=latest(r,1),due=base?base.at+studioDelay(i):0;
 const last=r.log.at(-1);
 const linkBack=link('Todos os projetos','#estudio','link orange');
 const assignment=[p.brief,p.change,p.transfer,'Peça uma crítica sobre o segundo trabalho. Registre a observação e o resultado de uma nova verificação.','Organize a seleção para seu portfólio.'][k];
 const route=routes[S.route||0][1],pos=route.indexOf(i),next=pos===-1?undefined:route[pos+1];
 main.innerHTML=`<div class="column st">
 <div class="path">${linkBack} / ${link('Módulo '+num(i+1),'#aulas/'+i)} / ${M[i].name}</div>
 <div class="stack"><div class="tagline">Projeto autoral · ${num(i+1)}</div><h1>${p.title}</h1>
 <div class="st-phase">${phases.map((name,n)=>`<span class="${n<k?'past':k===n?'now':''}">${n<k?'✓':num(n+1)} · ${name}</span>`).join('')}</div></div>
 <div class="st-layout"><div class="column">
 <section class="panel stack st-brief">
 <div class="tagline">${phases[k]||'Histórico completo'}</div><h2>${['Comece com uma cena vazia','Salve uma nova versão','Teste com outra referência','Uma segunda opinião','Selecione seu melhor trabalho'][k]}</h2>
 ${k===1?`<p class="sub">Pedido inicial · ${p.brief}</p>`:''}
 <p class="read">${assignment}</p>
 ${k===0?'<small>Use referências e documentação pontual. Faça o primeiro teste sem seguir uma receita. A mudança de direção aparece depois da sua primeira entrega independente.</small>':''}
 ${k===2?`<div class="hint"><strong>Revisão sugerida · ${studioDate(due)}</strong>Comece do zero. Deixe os arquivos anteriores fechados até terminar. ${Date.now()<due?'Se fizer agora, o registro indicará que o teste foi antecipado.':'Compare com o primeiro trabalho só depois da nova tentativa.'}</div>`:''}
 ${last&&!last.ok?'<div class="hint"><strong>Retome o ponto mais fraco</strong>'+p.tests.filter((t,j)=>last.marks[j]!==2).map(t=>t.drill).join(' ')+'</div>':''}
 </section>
 ${i===0?studioLab():''}
 ${studioForm(i,r,k,p)}
 </div>
 <aside class="stack">
 <section class="panel stack st-side"><img src="${p.image}" alt=""><h3>Antes de entregar</h3>
 <p class="sub">Registre o prazo antes de produzir. Preserve o arquivo anterior. Reabra a cópia em outra pasta e teste a câmera, as dependências e um quadro ou uma vista. Guarde provas da sua contribuição.</p>
 <div class="sep"></div>
 ${p.tests.map((t,j)=>`<details class="tip"><summary>${t.name}</summary><p>${t.check}</p></details>`).join('')}
 <small>Três resultados independentes com evidências permitem avançar. Qualquer falha gera outra tentativa. Isso é autoavaliação.</small>
 <button id="reviewSheet">Baixar ficha para revisor</button>
 ${link('Abrir aulas deste módulo','#aulas/'+i,'btn')}
 ${i===0?dl('files/atelie_inspecao.py','Inspeção opcional · Blender')+'<small>Em modo Objeto, selecione cinco malhas separadas alinhadas aos eixos, com a largura em X. Em N › Ateliê › Conferir os quatro apoios, escolha '+['Vitrine','Vitrine revisada','Projetor','Projetor','Projetor'][k]+'. A ferramenta mede dimensões e recuos. A inspeção visual continua com você.</small>':''}
 </section>
 <section class="panel stack"><h3>Histórico do projeto</h3>
 ${r.log.length?r.log.slice().reverse().map(a=>`<details class="tip"><summary>${phases[a.phase]} · ${studioDate(a.at)}</summary><p>${a.ok?'Registrado':'Tentativa para rever'}${a.phase===2&&a.early?' · Antecipado':''}</p>${fieldNames.map((key,j)=>written(a[key])?`<p><b>${j>=3&&j<=5?p.tests[j-3].name+' · '+a.marks[j-3]+'/2':evidenceLabels[j]}</b><br>${esc(a[key])}</p>`:'').join('')}</details>`).join(''):'<p class="sub">Suas tentativas vão aparecer aqui, inclusive as que você decidir refazer.</p>'}
 ${(r.reviews||[]).map(a=>`<p class="sub">30 dias · ${studioDate(a.at)} · ${a.ok?'Sem guia':'Retomar'}<br>${esc(a.note)}</p>`).join('')}
 <button id="st-report">Exportar diário</button>
 ${link('Backup do Caderno','#caderno','link orange')}</section></aside></div>
 <div class="spread">${linkBack}${next!==undefined?link('Próximo · '+projects[next].title,newUrl(next),'btn'):link('Meu caderno','#caderno','btn')}</div></div>`;
 linkBench();
 $('#reviewSheet').onclick=()=>download('Critica-'+num(i+1)+'.txt','text/plain;charset=utf-8',studioReviewPrompt(i));
 $('#st-report').onclick=()=>{const out=studioText(i);if(out)download('Projeto-'+num(i+1)+'.txt','text/plain;charset=utf-8',out);else notice('Registre sua primeira decisão para exportar o diário.')};
 if(k===4){
  $('#again').onclick=()=>{r.log[r.log.length-1].newCycle=true;r.draft={};save();studioProject();window.scrollTo(0,0)};
  return;
 }
 const form=$('#st-form'),submit=$('#st-submit');
 function sync(update){
  const reason=missingStudio(r,k,v),pass=k===3||textKeys.every((_,j)=>v.marks?.[j]===2);
  submit.disabled=!!reason;
  submit.textContent=k===3?'Registrar crítica e reteste':!pass&&!reason?'Guardar tentativa e refazer':['Entregar e abrir a mudança','Guardar revisão e ver outro problema','Registrar trabalho independente'][k];
  $('#st-status').textContent=reason||(!pass?'A tentativa ficará no histórico. Antes de avançar, repita os testes com nota 0 ou 1.':'Registro completo. Confira os arquivos antes de continuar.');
  if(update){S.studio[i]=r;save();$('#st-saved').textContent=local?'Rascunho salvo neste navegador. Guarde seus arquivos de produção à parte.':'Salvamento local indisponível. Baixe um backup no Caderno.'}
 }
 form.oninput=e=>{const key=e.target.dataset.key;if(fieldNames.includes(key)){v[key]=e.target.value;sync(true)}};
 form.querySelectorAll('[data-testid]').forEach(btn=>btn.onclick=()=>{
  const j=+btn.dataset.testid,n=+btn.dataset.grade;
  v.marks??=[];v.marks[j]=n;
  form.querySelectorAll('[data-testid="'+j+'"]').forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn))});
  $('#remedy'+j).open=n!==2;
  sync(true);
 });
 form.onsubmit=e=>{
  e.preventDefault();
  if(!studioAccept(r,k,studioClean(v),Date.now(),i))return;
  S.studio[i]=r;save();studioProject();window.scrollTo(0,0);
  if(local)notice(r.log.at(-1).ok?'Registro salvo no histórico.':'Tentativa salva. Reveja o teste indicado.');
 };
 sync(false);
}

// A revisão tardia é contada separadamente, inclusive quando o desafio foi antecipado.
const monthTasks=[
 'Modele uma mesa lateral de 50 × 40 cm, a 58 cm do chão, com tampo de 3 cm. Mude a espessura para 5 cm mantendo altura e apoio. Registre as medidas dos pés antes e depois.',
 'Modele uma tampa basculante sob uma prateleira. Descubra e documente a abertura máxima sem atravessar a prateleira.',
 'Construa uma esquina com três peças repetíveis. Mostre um encontro entre paredes em que a textura mantém escala e continuidade.',
 'Anime duas quedas de uma chave em 48 quadros cada. Mude a sensação de peso alterando os intervalos. Registre o quadro de contato em cada uma.',
 'Sem a pose anterior, modele em blocos alguém apoiado em uma só perna. Mostre de frente e de perfil como a pelve se equilibra.',
 'Em três poses mudas de uma nova personagem, mostre que ela reconhece uma voz. Registre qual delas outra pessoa identificou primeiro.',
 'Modele uma dobra animada de dedo. Mostre malha e silhueta no início, no fim e no quadro de maior perda de volume. Corrija e compare.',
 'Desenhe a silhueta de outra criatura. Anime um passo sob uma viga. Indique o quadro de menor folga com o obstáculo.',
 'Anime uma hesitação de dois segundos usando apenas olhos, cabeça e mão. Anote como alguém interpretou a cena sem ouvir a intenção.',
 'Fixe um pano em dois pontos e solte um deles. Compare dois níveis de rigidez, mantendo o restante da simulação igual.',
 'Faça uma luz varrer uma garrafa durante 24 quadros. Retome o render pela metade. Mostre as imagens imediatamente antes e depois da retomada.',
 'Conte em dois planos que alguém esqueceu um objeto. Inverta a ordem e anote como a leitura mudou.',
 'Modele uma curva com um furo perto da borda. Mostre um reflexo antes e depois de reposicionar a topologia problemática.',
 'Esculpa a cabeça de outra espécie sem pelo. Reserve um ângulo para o fim e registre dois desvios entre referência e modelo.',
 'Separe vidro fosco e polido pela resposta à luz. Compare duas iluminações sem mudar a cor base. Registre a diferença do reflexo.',
 'Faça uma mão torcer uma maçaneta. Teste contato e distribuição da torção do antebraço em três vistas. Registre um ajuste.',
 'Distribua vinte placas em uma rua. Compare cópias e instâncias na mesma vista e registre a diferença de memória ou tempo.',
 'Dirija uma ação inédita de cinco segundos. Peça uma mudança, preserve a duração e registre que quadros precisaram ser recalculados.'
];
function monthWhen(r){
 const transfer=latest(r,2);
 if(!transfer)return 0;
 const last=r.reviews?.at(-1);
 if(!last||last.at<transfer.at)return transfer.at+30*day;
 return last.ok?0:last.at+day;
}
function monthCard(i){
 const r=projectAt(i),due=monthWhen(r);
 if(!due)return '';
 const today=Date.now()>=due;
 return `<details class="tip" ${today?'open':''}>
 <summary>${num(i+1)} · ${projects[i].title} · ${today?'Rever hoje':studioDate(due)}</summary>
 <div class="list"><p>${monthTasks[i]}</p>${today?`<label class="list">Arquivo, teste e resultado<textarea id="later${i}" maxlength="1000" placeholder="O que você resolveu sem consultar a aula? Em que ponto travou?">${esc(r.pending)}</textarea></label>
 <div class="row"><button data-month="${i}" data-pass="1">Refiz sozinho</button><button data-month="${i}" data-pass="0">Retomar amanhã</button></div>`:'<small>Quando a data chegar, registre aqui sua tentativa em uma cena nova.</small>'}
 ${link('Consultar o histórico',newUrl(i),'link orange')}</div></details>`;
}
function monthNotebook(){
 const list=projects.map((_,i)=>i).filter(i=>monthWhen(projectAt(i))).sort((i,j)=>monthWhen(projectAt(i))-monthWhen(projectAt(j)));
 const passed=projects.filter((_,i)=>latest(projectAt(i),2)&&!monthWhen(projectAt(i))).length;
 if(!passed&&!list.length)return '';
 return `<section class="box stack" id="later"><h3>Após 30 dias · ${passed} retomadas sem guia</h3><p class="sub">Cada novo problema concluído gera um teste curto para um mês depois. Recrie em outra cena, guarde a prova e registre o que precisou consultar.</p>${list.map(monthCard).join('')}</section>`;
}
function listenMonth(){
 const box=$('#later');if(!box)return;
 box.oninput=e=>{
  if(!/^later\d+$/.test(e.target.id))return;
  const r=S.studio[Number(e.target.id.slice(5))];
  if(r){r.pending=e.target.value;save()}
 };
 box.onclick=e=>{
  const b=e.target.closest('button[data-month]');if(!b)return;
  const i=Number(b.dataset.month),r=S.studio[i],due=r&&monthWhen(r);
  if(!due||Date.now()<due)return;
  if(!written(r.pending)){notice('Registre a evidência ou a dificuldade antes de continuar.');return}
  r.reviews??=[];r.reviews.push({at:Date.now(),ok:b.dataset.pass==='1',note:r.pending});
  r.pending='';save();notes();$('#later')?.scrollIntoView({block:'center'});
  if(local)notice(b.dataset.pass==='1'?'Retomada registrada.':'A tarefa volta amanhã.');
 };
}
