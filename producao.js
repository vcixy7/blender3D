'use strict';
const labData=[
 ['Chanfro e escala',89,9,'A quina de uma carcaça muda de largura mesmo com um único valor de chanfro. Descubra se o problema vem do número de segmentos ou da transformação do objeto.',
 ['Abra A e salve uma cópia. No Outliner, selecione Carcaca. Na vista 3D, use N e abra Item. Anote Dimensions e Scale em X, Y e Z. A caixa mede 1,94 × 0,63 × 1,10 m. O modificador Acabamento usa 0,075 m e cinco segmentos.',
 'Em modo Objeto, abra Object › Apply › Scale (Ctrl+A, Scale). A escala dos três eixos passa a 1. O tamanho externo deve permanecer igual. Se a posição mudar, desfaça e verifique se escolheu apenas a escala.',
 'Renderize com F12 e compare o canto superior direito com o da versão A. Conte os segmentos do modificador e siga a faixa clara por duas arestas. Aplique a mesma análise a uma alça oblonga feita por você.'],
 'A escala anterior deformava o chanfro depois do cálculo. Na versão B, a escala é unitária e o modificador continua editável. A câmera, as dimensões e os segmentos são os mesmos.'],
 ['Lia e a perspectiva',92,39,'O rosto parece mudar de proporção. Teste quanto da diferença vem da distância de observação. Este busto é uma interpretação didática da Lia.',
 ['No quadro 1, renderize A com F12. No Outliner escolha a câmera do retrato. Confira a lente de 21 mm e a posição Y de −546 unidades da cena. Preserve X, Z e a rotação.',
 'Em Camera Data Properties › Lens, altere a distância focal para 75 mm. Em N › Item, mude Y para −1950. A relação entre distância e lente mantém o enquadramento aproximado no plano central. Nenhum vértice precisa mudar.',
 'Compare nariz, orelhas e largura do rosto nas imagens. Faça a terceira experiência com lente de 50 mm e Y de −1300. Compare o contorno sob a mesma luz.'],
 'B usa 75 mm a uma distância maior. A projeção muda a relação de tamanho entre planos próximos e distantes. Para estudar semelhança, acerte a câmera antes de corrigir o crânio.'],
 ['Reflexo e rugosidade',97,22,'Três amostras recebem a mesma iluminação. Produza três acabamentos sem alterar cor base, exposição ou luz.',
 ['Renderize a cena A. Com Amostra_2 selecionada, abra o Shader Editor e identifique o nó Principled BSDF do material Verniz_2. O valor inicial de Roughness é 0,12 nas três esferas.',
 'Conserve 0,12 em Amostra_1. Use 0,38 em Amostra_2 e 0,72 em Amostra_3. Confira o nome do material de cada esfera. Se todas mudarem juntas, verifique se elas compartilham um único material.',
 'Renderize, marque a largura do reflexo em cada esfera e repita com a luz Faixa duas vezes mais larga. Compare primeiro a mesma esfera entre imagens. Depois compare esferas dentro da mesma imagem.'],
 'B mantém luz, cor e câmera. O reflexo se espalha com a rugosidade. As esferas ocupam posições diferentes, por isso a comparação mais controlada é a mesma esfera em A e B.'],
 ['Pesos de uma dobra',103,47,'O cotovelo quebra no quadro 37. Os pesos somam 1 nas duas versões. Investigue como a distribuição entre os anéis altera o resultado.',
 ['Abra A e salve sua cópia. Selecione B_Pele no Outliner. Compare os quadros 1, 19, 37 e 55. O corretivo Volume_ensaio está silenciado nas duas versões. Use Shift+Alt+Z para exibir os elementos da vista se necessário.',
 'No quadro 1, entre em modo Edição (Tab), desmarque tudo e selecione o anel central em Z local igual a zero. Na lista de grupos de vértices, atribua 0,5 a Braco e 0,5 a Antebraco com Assign. Verifique cada grupo antes de confirmar. Se a seleção atravessar o membro, isole o anel visto de lado com raio X.',
 'Nos anéis acima, aumente progressivamente Braco e reduza Antebraco, sempre somando 1. Faça o inverso abaixo. Teste 0,65 e 0,35 no primeiro par de anéis. Volte ao modo Objeto, reproduza a ação e compare o lado interno e o externo no quadro 37.'],
 'A usa transição rígida. B preserva o mesmo esqueleto e distribui pesos por vários anéis. A dobra suaviza, mas ainda pode perder volume. Só estude um corretivo depois de avaliar a distribuição e a topologia.'],
 ['O erro no quarto módulo',110,17,'Uma fresta e uma sobreposição aparecem na mesma fileira. Descubra se a largura das peças ou o passo da repetição mudou.',
 ['Use a vista superior (Num 7 ou View › Viewpoint › Top). Selecione Moldura_1 a Moldura_5 uma por vez e anote Location X em N › Item. O passo de projeto é de 1 m. A largura de 0,999 m deixa 1 mm de junta entre molduras.',
 'Compare os centros em X. No Outliner selecione Moldura_4, Vidro_4, Etiqueta_4 e Coroa_4 com Ctrl+clique. Na vista 3D, em modo Objeto, desloque o grupo 0,18 m para a esquerda (G, X, -0.18, Enter).',
 'Confirme os centros −2, −1, 0, 1 e 2. Verifique o alinhamento da cobertura e das etiquetas em câmera e em planta. Faça uma terceira versão deslocando só o vidro e explique por que a medida da moldura sozinha não basta.'],
 'A tem passos de 1,18 m e 0,82 m perto do módulo 4. Em B, os quatro intervalos medem 1 m. Redimensionar as laterais teria criado peças incompatíveis com a grade.'],
 ['Continuidade no corte',114,76,'A encomenda parece voltar depois do quadro 24. Descubra por que a direção na tela muda embora a posição em X continue aumentando.',
 ['Abra A e navegue entre os quadros 23 e 26. Na vista de câmera (Num 0 ou View › Cameras › Active Camera), siga o centro do pacote em cada par de quadros. Registre a posição da haste clara. Há uma troca de câmera no 25.',
 'Em vista superior, compare Plano_01 e Plano_02 com o eixo X do trilho. No quadro 25 selecione Plano_02. Em N › Item, mude a posição Y de 4,2 para −4,2. Preserve X = 1,2 e Z = 1,8. Para voltar a mirar no centro do trilho, use rotações XYZ de aproximadamente 79,62°, 0° e 15,95°.',
 'Teste os dois lados do corte em velocidade normal. Guarde os quadros 23, 24, 25 e 26. Compare a direção projetada dentro de cada plano. Não tente igualar a posição exata do pacote entre câmeras de enquadramentos diferentes.'],
 'B mantém a segunda câmera no mesmo lado do trilho. A animação do pacote permanece igual. Cruzar o eixo também pode funcionar quando o espectador acompanha o cruzamento ou recebe uma nova referência espacial.']
];
function cleanCases(source){
 const out={};
 productionCases.forEach((item,i)=>{
  const k=i+86,v=source?.[k];if(!v||typeof v!=='object')return;
  const picks=Array.isArray(v.picks)?v.picks.filter(n=>n===0||n===1).slice(-24):[];
  const result={picks};
  for(const key of ['before','after','newCase'])result[key]=typeof v[key]==='string'?v[key].slice(0,1100):'';
  out[k]=result;
 });
 return out;
}
function prodReady(v){return !!v&&['before','after','newCase'].every(k=>written(v[k]))}
function prodImage(j,s){return 'media/Producao_'+num(j+1)+'_'+s+'.webp'}
function prodFile(j,s){return 'files/Producao_'+num(j+1)+'_'+s+'.blend'}
function productionBanner(){
 return link('<img alt="" src="'+prodImage(0,'A')+'"><img alt="" src="'+prodImage(3,'B')+'"><div class="grow"><strong>Laboratórios de produção</strong><span>6 comparações no Blender e 31 casos para investigar nas aulas avançadas</span></div><b>Investigar</b>','#producao','callout');
}
function caseLink(l){
 const j=l.mod-12;
 if(j<0)return '';
 return link('<img alt="" src="'+prodImage(j,'A')+'"><div class="grow"><small>Teste de diagnóstico · aula '+num(l.id+1)+'</small><strong>'+productionCases[l.id-86].title+'</strong></div><b>Abrir caso</b>','#producao/'+l.id,'callout inLesson');
}
function caseNotebook(){
 const log=productionCases.map((c,i)=>[c,i+86]).filter(([c,id])=>S.cases[id]);
 return '<section class="box stack"><div class="spread"><h3>Laboratórios de produção</h3>'+link('Ver os casos','#producao','btn small')+'</div><p class="sub">O registro indica que há anotações. Guarde as versões e os testes do Blender em sua pasta.</p>'+log.map(([c,id])=>link('<span class="mono">'+num(id+1)+'</span><span class="grow">'+c.title+'</span><small>'+(prodReady(S.cases[id])?'Com evidências descritas':'Em estudo')+'</small>','#producao/'+id,'entry')).join('')+'</section>';
}
function caseText(){
 return productionCases.map((c,i)=>{
  const v=S.cases[i+86];if(!v)return '';
  return ['CASO · '+(i+87)+' · '+c.title,c.question,'Tentativas — '+v.picks.map(j=>c.answers[j]).join(' → '),'Primeira hipótese — '+(v.before||''),'Correção e teste — '+(v.after||''),'Variação sem guia — '+(v.newCase||''),'Prova solicitada — '+c.proof,'',''].join('\n');
 }).join('');
}
function productionPage(){
 const current=L[idx];
 if(!current||idx<86||!productionCases[idx-86]){
  main.innerHTML=`<div class="column prod">
  <div class="path">${link('Início','#inicio')} / Formação avançada</div>
  ${heading('Aulas 87 a 117','Laboratórios de produção','Observe uma falha, escolha o primeiro teste e refaça a solução em outra peça. Cada módulo tem uma cena de treino em duas versões e casos diferentes para praticar.')}
  <div class="box stack"><h3>Por onde entrar</h3><p>Se ainda está aprendendo a navegar, comece pela aula 1. Se já modela seguindo vídeos, abra um problema abaixo. Para cada cena há uma aula de base, uma experiência guiada e um projeto em que você aplica a técnica sem copiar a solução.</p><div class="row">${link('Ir à primeira aula','#aula/0','btn')}${link('Testar no Estúdio','#estudio','btn')}</div></div>
  <div class="prod-grid">${labData.map(([name,key,pre,q],j)=>`<section class="panel stack">
  <img class="prod-img" alt="${name} · render do Blender" src="${prodImage(j,'A')}">
  <div class="tagline">Laboratório ${num(j+1)} · módulo ${j+13}</div><h2>${name}</h2><p>${q}</p>
  <div class="row">${link('Começar laboratório','#producao/'+(key-1),'btn primary')}${link('Base · aula '+pre,'#aula/'+(pre-1),'btn')}</div>
  <div>${group(j+12).map(l=>`<a class="entry" href="#producao/${l.id}"><span class="mono">${l.id+1}</span><span class="grow">${productionCases[l.id-86].title}</span><small>${prodReady(S.cases[l.id])?'Registrado':S.cases[l.id]?'Retomar':'→'}</small></a>`).join('')}</div>
  </section>`).join('')}</div></div>`;return;
 }
 const id=idx,j=current.mod-12,[name,key,pre,q,steps,why]=labData[j],c=productionCases[id-86];
 const v=S.cases[id]||{picks:[]};
 const takeNote=(key,label,hint)=>`<label class="list">${label}<textarea data-log="${key}" rows="3" maxlength="1100" placeholder="${hint}">${esc(v[key])}</textarea></label>`;
 const lab=`<div class="stack">
 <p>${q}</p>
 ${j===5?'<small>Plano de referência · quadro 24</small>'+vizPic(prodImage(5,'24'),'Antes do corte'):''}
 <small>Cena A · tente primeiro</small>${vizPic(prodImage(j,'A'),name+' · ponto de partida')}${dl(prodFile(j,'A'),'Baixar cena A · .blend')}
 <details class="tip"><summary>Praticar com orientação</summary><div class="stack">${steps.map((s,i)=>'<p><strong class="orange">'+num(i+1)+' · </strong>'+s+'</p>').join('')}</div></details>
 <details class="tip"><summary>Conferir a solução B</summary><div class="list"><p>${why}</p>${vizPic(prodImage(j,'B'),name+' · comparação')}${dl(prodFile(j,'B'),'Baixar cena B · .blend')}</div></details>
 <small>Renders das cenas no Blender 4.3.2. As teclas seguem o mapa padrão. Abra uma cópia e preserve o arquivo A.</small>
 </div>`;
 main.innerHTML=`<div class="column prod"><div class="path">${link('Laboratórios','#producao')} / ${link('Aula '+(id+1)+' · '+esc(current.title),'#aula/'+id)}</div>
 ${heading('Caso '+num(id-85)+' de 31',c.title,c.question)}
 <div class="prod-layout"><div class="column">
 <section class="panel stack"><h2>Escolha o primeiro teste</h2>
 ${takeNote('before','Hipótese antes da correção','Em qual quadro ou vista surge o problema? O que você espera observar?')}
 ${c.answers.map((a,n)=>`<button type="button" class="diagnose" data-try="${n}"><span class="mono">${n?'B':'A'}</span> ${a}</button>`).join('')}
 <div id="diagnosis" role="status"></div></section>
 <section class="panel stack"><div class="tagline">Tentativa independente</div><h2>Leve a decisão ao Blender</h2><p>${c.task}</p>
 <div class="hint"><strong>O que entregar</strong>${c.proof}</div>
 ${takeNote('after','Correção e resultado','Arquivo, versão, variável isolada e resultado do reteste. O que continuou errado?')}
 ${takeNote('newCase','Aplicação sem guia','Qual outra referência, peça ou plano você usou? O que precisou mudar?')}
 <small id="caseSave" role="status">O Caderno guarda só os textos e as escolhas. Salve os arquivos de produção separadamente.</small>
 <div class="row">${link('Ver meu caderno','#caderno','btn')}${link('Aplicar no projeto '+num(current.mod+1),'#estudio/'+current.mod,'btn primary')}</div></section></div>
 <aside class="column"><section class="panel stack"><div class="tagline">Laboratório ${num(j+1)}</div>
 <h2>${name}</h2>${key!==id+1?'<p class="sub">Estudo complementar do módulo. Para o exercício deste caso, use os materiais da aula '+(id+1)+'.</p>':''}
 ${lab}</section><section class="box list"><h3>Se precisar de apoio</h3>${link('Rever a aula '+(id+1),'#aula/'+id,'link orange')}${link('Fundamento · '+esc(L[pre-1].title),'#aula/'+(pre-1),'link orange')}</section></aside>
 </div><div class="spread">${link('Todos os casos','#producao','btn')}${id<116?link('Próximo caso →','#producao/'+(id+1),'btn primary'):link('Projeto final','#estudio/17','btn primary')}</div></div>`;
 function persist(){
   S.cases[id]=v;save();
   $('#caseSave').textContent=local?(prodReady(v)?'Três registros salvos. Peça uma crítica com os arquivos em mãos.':'Rascunho salvo no Caderno deste navegador.'):'Não foi possível salvar no navegador. Exporte o backup no Caderno.';
 }
 const choices=main.querySelectorAll('[data-try]');
 function feedback(){
  const n=v.picks.at(-1),box=$('#diagnosis');
  choices.forEach(b=>{b.classList.toggle('selected',Number(b.dataset.try)===n);b.setAttribute('aria-pressed',String(Number(b.dataset.try)===n))});
  if(n===undefined)return;
  const ok=n===c.correct;
  box.className=ok?'success':'hint';
  box.innerHTML='<strong>'+(ok?'Esse teste isola a causa.':'Essa escolha deixa uma dúvida. Tente de novo.')+'</strong>'+esc(c.why)+'<br><small>Escolhas registradas · '+v.picks.map(p=>p?'B':'A').join(' → ')+'</small>';
 }
 choices.forEach(b=>b.onclick=()=>{v.picks.push(Number(b.dataset.try));v.picks=v.picks.slice(-24);feedback();persist()});
 main.querySelectorAll('[data-log]').forEach(t=>t.oninput=()=>{v[t.dataset.log]=t.value;persist()});
 feedback();
}
