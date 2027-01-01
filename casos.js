const productionCases=[
  {
    "title": "A borda que deve ficar",
    "question": "Ao selecionar bordas não manifold, o aro do copo e uma fresta na lateral acendem juntos. O que corrigir primeiro?",
    "answers": [
      "Fechar tudo com uma face e recalcular as normais.",
      "Isolar a fresta e conferir se o aro liga as paredes interna e externa."
    ],
    "why": "O comando aponta uma condição topológica. A função da peça determina se a abertura é intencional. Tampar o aro pode inutilizar o copo.",
    "task": "Crie um cilindro aberto no topo, remova também uma face lateral e reconstrua apenas essa face. Adicione espessura em uma cópia.",
    "proof": "Mostre a seleção antes e depois. Explique por que o contorno superior da malha base pode permanecer aberto e como a versão espessa fecha a borda.",
    "correct": 1
  },
  {
    "title": "Um reflexo com uma quina",
    "question": "Uma faixa clara se estreita perto de um polo e o vinco continua no nível 3 de subdivisão. Qual é o teste de menor custo?",
    "answers": [
      "Desligar a subdivisão e reposicionar o polo em uma área mais plana.",
      "Subir para nível 5 e ampliar a luz para suavizar a faixa."
    ],
    "why": "Subdividir repete a influência da malha de controle. Uma fonte grande pode esconder o vinco sem alterar o fluxo das faces.",
    "task": "Num painel curvo de oito segmentos, aproxime dois anéis só de um lado. Compare a faixa antes e depois de uniformizar o espaçamento.",
    "proof": "Faça a luz percorrer o painel. Registre a pior imagem com a malha base visível e compare dois níveis de subdivisão.",
    "correct": 0
  },
  {
    "title": "O raio que muda de direção",
    "question": "Uma caixa foi alongada em modo Objeto. O chanfro de mesma largura parece mais largo em X que em Z. O que testar antes de refazer as arestas?",
    "answers": [
      "Aumentar os segmentos do chanfro sem tocar na escala.",
      "Aplicar a escala numa cópia e manter o mesmo modificador."
    ],
    "why": "A geometria que o modificador produz é afetada pela escala do objeto. Mais segmentos melhoram a resolução da curva, sem corrigir uma escala desigual.",
    "task": "Resolva a carcaça do laboratório 01. Mude a largura do corpo em modo Edição e repita o teste de luz.",
    "proof": "Registre dimensões, escala, largura e reflexos junto a duas quinas perpendiculares.",
    "correct": 1
  },
  {
    "title": "Um carro bonito de frente",
    "question": "A porta parece alinhada na lateral, mas o reflexo quebra entre porta e paralama. Qual controle separa a folga de uma falha de superfície?",
    "answers": [
      "Testar as peças com material neutro e mover uma faixa de luz sobre a junção.",
      "Reduzir a abertura entre peças até a linha escura sumir em uma imagem."
    ],
    "why": "Uma folga intencional interrompe a imagem. A direção da faixa de cada lado revela se as superfícies se encontram com inclinações incompatíveis.",
    "task": "Duplique uma faixa curva da carroceria, separe em painéis e altere um anel na borda. Restaure a curvatura sem soldar as peças.",
    "proof": "Entregue reflexo em três posições, malha de controle e uma prova de abertura da porta.",
    "correct": 0
  },
  {
    "title": "O relevo que virou cavidade",
    "question": "O bake parece correto no arquivo de origem. No destino, as saliências viram sulcos apenas no eixo vertical. Qual hipótese merece um teste controlado?",
    "answers": [
      "Verificar espaço de dados, tangentes e convenção do canal verde em uma cópia.",
      "Duplicar a resolução do bake com a mesma configuração de leitura."
    ],
    "why": "Mais resolução preserva o mesmo erro de interpretação. Uma inversão de canal só se justifica se o destino usar outra convenção.",
    "task": "Modele uma seta em alto relevo. Compare o mapa como dado não cromático, use o nó Normal Map e teste a luz pelos quatro lados antes de alterar um canal.",
    "proof": "Apresente a seta em alto e baixo nível de detalhe, o UV e a reimportação com as convenções anotadas.",
    "correct": 0
  },
  {
    "title": "O nariz parece grande",
    "question": "A mesma cabeça parece outra pessoa quando você aproxima a câmera e abre a lente. Qual variável investigar antes de esculpir?",
    "answers": [
      "Reduzir a projeção do nariz observando somente a imagem mais próxima.",
      "Fixar a malha e comparar distâncias com enquadramento semelhante."
    ],
    "why": "A distância relativa de nariz, orelhas e câmera muda a perspectiva. Alterar só a distância focal da mesma posição recorta a vista.",
    "task": "Use o laboratório 02. Depois fotografe um objeto seu a duas distâncias, ajustando o recorte para igualar a altura aparente.",
    "proof": "Meça largura do nariz em relação à distância entre olhos nas duas imagens. Separe diferença de perspectiva e diferença da malha.",
    "correct": 1
  },
  {
    "title": "O olho sem profundidade",
    "question": "A pupila alinha de frente, mas a pálpebra atravessa o globo em três quartos. Qual é a primeira correção?",
    "answers": [
      "Conferir a órbita e a curvatura da borda em torno do globo em perfil.",
      "Mover apenas a pupila para que fique visível em três quartos."
    ],
    "why": "A pálpebra precisa acompanhar a superfície tridimensional do olho. Corrigir a íris isoladamente não reposiciona a borda.",
    "task": "Modele uma pálpebra sobre uma esfera. Guarde frente, perfil, vista inferior e uma pose parcialmente fechada.",
    "proof": "Marque onde a transição desaparecia. Mostre a mesma região sob uma luz lateral e sem material pintado.",
    "correct": 0
  },
  {
    "title": "O ombro que sobe sozinho",
    "question": "Ao erguer o braço até o alto, o ombro parece uma bola colada no tronco. Onde investigar o movimento?",
    "answers": [
      "Adicionar só um volume maior ao deltoide em todas as poses.",
      "Marcar caixa torácica, clavícula, escápula e braço em três poses da referência."
    ],
    "why": "A relação entre essas massas muda com o alcance. Uma forma maior pode mascarar uma transição em um único ângulo.",
    "task": "Esculpa o mesmo tronco com braço baixo, horizontal e acima da cabeça. Indique as posições dos marcos em uma vista posterior.",
    "proof": "Mostre em argila as três silhuetas e explique como o pescoço se relaciona com a elevação da cintura escapular.",
    "correct": 1
  },
  {
    "title": "Uma pegada que flutua",
    "question": "Num cabo cônico, as pontas tocam a superfície mas a palma não sustenta o objeto. O que deve orientar a pose?",
    "answers": [
      "Acomodar o arco da palma e a oposição do polegar antes de fechar os dedos.",
      "Girar as três falanges de cada dedo pelo mesmo ângulo."
    ],
    "why": "A mão se adapta à seção do cabo e à tarefa. Uma rotação uniforme tende a produzir contatos incompatíveis.",
    "task": "Construa primeiro uma luva em blocos. Faça uma pega firme e outra suave no mesmo objeto e verifique o lado oculto.",
    "proof": "Mostre as zonas de contato e dois espaços negativos distintos. Teste outra espessura de cabo.",
    "correct": 0
  },
  {
    "title": "A pata que patina",
    "question": "O cão avança com a pata de apoio deslizando na rua. Qual comparação localiza o erro?",
    "answers": [
      "Aumentar o comprimento da perna durante todo o ciclo.",
      "Medir a posição da pata em relação ao chão durante o apoio, junto do avanço do tronco."
    ],
    "why": "O pé pode parecer parado em relação à câmera e se mover em relação ao mundo. A comparação precisa de um ponto fixo.",
    "task": "Marque o chão no primeiro contato. Faça um ciclo de caminhada e outro com passo curto. Observe os apoios contra as marcas.",
    "proof": "Registre o deslocamento horizontal entre contato e saída e identifique a fase em que a pata deve deixar o chão.",
    "correct": 1
  },
  {
    "title": "Um brilho largo demais",
    "question": "O reflexo ficou mais difuso depois de você mudar ao mesmo tempo a fonte e o material. Qual teste identifica a causa?",
    "answers": [
      "Fixar câmera e fonte, comparar a rugosidade e depois variar só o tamanho da fonte.",
      "Mudar o ganho da imagem até os dois pontos de brilho terem a mesma luminosidade."
    ],
    "why": "O tamanho angular da fonte e a rugosidade influenciam a largura aparente. A exposição não separa as duas causas.",
    "task": "Faça o laboratório 03 e monte uma tabela de duas rugosidades por dois tamanhos de luz.",
    "proof": "Guarde as quatro imagens e diga qual diferença permaneceu quando a fonte mudou.",
    "correct": 0
  },
  {
    "title": "Duas sombras no rosto",
    "question": "Ao inverter a luz, uma sombra no nariz permanece à esquerda e outra aparece à direita. O que comparar?",
    "answers": [
      "Eliminar toda variação de cor do rosto.",
      "Comparar a textura sem luz com o resultado iluminado e separar pigmento de sombra pintada."
    ],
    "why": "Uma sombra pintada pode ser uma escolha estilística, mas precisa ser compatível com a direção de arte e com as luzes da sequência.",
    "task": "Na sua pintura da Lia, separe cor local e sombra em camadas. Teste luz dos dois lados e crie uma variante diurna.",
    "proof": "Mostre as camadas e justifique uma sombra fixa que preservou ou removeu.",
    "correct": 1
  },
  {
    "title": "Pele encerada",
    "question": "Com a luz atrás, a orelha e a bochecha brilham quase por igual. Onde começar o diagnóstico?",
    "answers": [
      "Verificar escala e espessura e comparar dispersão desligada e ligada.",
      "Acrescentar poros de maior intensidade em todo o rosto."
    ],
    "why": "A distância que a luz percorre no material tem relação com o tamanho do objeto. Microrrelevo não resolve uma escala de dispersão inadequada.",
    "task": "Modele uma cunha fina e outra espessa. Use o mesmo material, teste contraluz e luz frontal e altere uma variável de dispersão por vez.",
    "proof": "Apresente as dimensões e os pares de render. Explique o que mudou na borda fina e na massa espessa.",
    "correct": 0
  },
  {
    "title": "Cabelo solto na raiz",
    "question": "Na pose neutra o cabelo assenta, mas na virada a raiz desliza sobre a testa. O que conferir?",
    "answers": [
      "Aumentar a densidade das mechas para esconder a pele.",
      "Inspecionar a ligação das raízes à superfície que acompanha a deformação."
    ],
    "why": "Mais fios repetem o movimento de uma base mal presa. Uma guia isolada permite identificar se a superfície ou a curva está atrasada.",
    "task": "Teste uma mecha só. Marque três raízes e acompanhe repouso, metade da virada e retorno. Depois compare guias e cartões.",
    "proof": "Entregue a aproximação dos três pontos de fixação e compare a silhueta em movimento no tamanho de exibição.",
    "correct": 1
  },
  {
    "title": "Duas exportações diferentes",
    "question": "O rosto parece correto no Blender e perde detalhes claros após exportar. O que comparar primeiro?",
    "answers": [
      "Comparar o mesmo quadro com exposição e transformação de exibição anotadas em um visualizador compatível.",
      "Escurecer o material da pele até combinar com a captura de um leitor desconhecido."
    ],
    "why": "Um arquivo linear e uma imagem preparada para exibição podem ser interpretados de formas diferentes. A investigação começa no caminho da cor.",
    "task": "Salve o mesmo quadro em EXR linear e PNG para exibição. Reabra-os com tratamento adequado e compare uma faixa neutra e a pele.",
    "proof": "Documente em qual etapa foi aplicada a transformação de exibição e identifique uma possível aplicação dupla.",
    "correct": 0
  },
  {
    "title": "A axila que pinça",
    "question": "O corpo parece limpo em repouso. A dobra só surge no meio do alcance. Que teste separa o efeito da malha e o dos pesos?",
    "answers": [
      "Manter a topologia e comparar duas distribuições de pesos na mesma sequência.",
      "Remalhar todo o corpo, refazer pesos e mudar a pose simultaneamente."
    ],
    "why": "A segunda opção perde a causa do erro. Primeiro compare pesos mantendo todo o resto. Se persistir, teste uma alteração local da malha e repita a mesma pose.",
    "task": "Faça duas versões de uma manga com os mesmos anéis. Compare o início, 25%, 50%, 75% e o extremo da elevação do braço.",
    "proof": "Entregue as cinco poses, um contorno sobreposto e a identificação da menor alteração eficaz.",
    "correct": 0
  },
  {
    "title": "A dobra vira uma quina",
    "question": "Os dois ossos estão alinhados. A soma dos pesos é 1, mas cada anel responde inteiro a um único osso. Por que o cotovelo quebra?",
    "answers": [
      "Porque normalizar os valores novamente é o único passo ausente.",
      "Porque soma correta e transição gradual são propriedades diferentes."
    ],
    "why": "Um vértice com pesos 1 e 0 já está normalizado. O salto entre anéis vizinhos permanece até redistribuir influências.",
    "task": "No laboratório 04, mantenha o corretivo desativado e distribua a influência entre os ossos. Teste também uma torção.",
    "proof": "Mostre o mapa de pesos em cinco anéis, o quadro 37 e dois intermediários na mesma vista.",
    "correct": 1
  },
  {
    "title": "O músculo aparece em repouso",
    "question": "O corretivo feito para esforço surge com o cotovelo reto. Qual teste localiza o motivo?",
    "answers": [
      "Isolar a influência do corretivo em repouso, flexão, esforço e combinação.",
      "Reduzir o volume da malha base em todas as poses."
    ],
    "why": "A malha neutra pode estar certa. A correção precisa de uma faixa de ativação e pode depender de mais de um movimento.",
    "task": "Crie uma grade de duas flexões por dois valores de esforço. Anote o valor do corretivo e compare com ele silenciado.",
    "proof": "Apresente a grade, a curva de influência e uma pose não usada ao criar a correção.",
    "correct": 0
  },
  {
    "title": "O punho salta no controle",
    "question": "A mão muda de posição exatamente quando a animação alterna entre IK e FK. O que conferir antes de mexer nas curvas?",
    "answers": [
      "Suavizar todas as curvas dos dedos.",
      "Igualar as transformações visuais das duas cadeias no quadro da troca e conferir o polo."
    ],
    "why": "Interpolação suave não resolve uma troca entre poses incompatíveis. A posição do punho sozinha também não fixa a orientação do cotovelo.",
    "task": "Faça uma pega com a mão livre, apoie-a na mesa e troque de controle. Registre o quadro anterior, o da troca e o seguinte.",
    "proof": "Meça a distância ao ponto de apoio e compare a orientação da palma e do cotovelo.",
    "correct": 1
  },
  {
    "title": "Sorriso e piscada colidem",
    "question": "Piscada e sorriso funcionam sozinhos. Juntos, a bochecha invade a pálpebra. O que testar?",
    "answers": [
      "Criar uma correção para a combinação preservando as formas isoladas.",
      "Reduzir a piscada de todas as expressões até caber no sorriso."
    ],
    "why": "O defeito surge na soma. Limitar todas as piscadas pode impedir o fechamento em repouso. Teste influências parciais também.",
    "task": "Monte uma grade com cada controle em 0, 0,5 e 1. Corrija só a região crítica e reproduza a combinação animada.",
    "proof": "Entregue as nove combinações, perfil no pior instante e comparação de uma piscada neutra.",
    "correct": 0
  },
  {
    "title": "A carga parece vazia",
    "question": "Uma mala pesada sobe com a mesma aceleração da mão vazia e o tronco permanece imóvel. O que mudar primeiro?",
    "answers": [
      "Acrescentar ruído na trajetória da mão.",
      "Rever antecipação, transferência de apoio e intervalo entre o esforço e a saída da carga."
    ],
    "why": "O peso é lido na relação entre forças sugeridas, corpo e objeto. Tremor sem mudança de apoio dificilmente explica a carga.",
    "task": "Grave duas referências seguras com esforços simulados. Bloqueie a mesma ação leve e pesada, com igual duração e câmera.",
    "proof": "Anote quando a carga deixa o solo, a mudança do apoio e o que um observador percebeu sem explicação.",
    "correct": 1
  },
  {
    "title": "O avental explode",
    "question": "O tecido atravessa a cintura no primeiro quadro e se afasta violentamente no segundo. Onde intervir primeiro?",
    "answers": [
      "Corrigir a interseção inicial, a escala e as distâncias de colisão antes de recalcular.",
      "Aumentar a qualidade de render e a resolução do tecido ao mesmo tempo."
    ],
    "why": "Um estado inicial penetrado exige uma correção grande do simulador. Densidade e render não substituem uma posição inicial coerente.",
    "task": "Isole uma faixa presa à cintura e calcule 24 quadros. Retire o contato indevido, recalcule em outro cache e só depois acrescente camadas.",
    "proof": "Mostre os quadros 1, 2 e 24, a distância inicial e as duas configurações.",
    "correct": 0
  },
  {
    "title": "O tecido ignora a edição",
    "question": "O movimento continua idêntico após mudar a rigidez e aparece até com a simulação já calculada. Como testar a hipótese de cache?",
    "answers": [
      "Alterar o material para realçar as dobras.",
      "Manter a cópia antiga e recalcular uma variante curta em cache independente."
    ],
    "why": "A reprodução pode estar lendo resultados anteriores. Uma variante curta com alteração grande ajuda a distinguir cache antigo de efeito discreto.",
    "task": "Salve duas cópias. Calcule o mesmo trecho a partir do início em pastas distintas com rigidez diferente e as demais condições fixas.",
    "proof": "Registre a versão do cache, o primeiro quadro divergente e o tempo até o repouso.",
    "correct": 1
  },
  {
    "title": "A fachada dá um salto",
    "question": "Uma fileira apresenta uma abertura e uma sobreposição vizinha. Todos os módulos medem o mesmo. Onde investigar?",
    "answers": [
      "Medir as posições das origens e calcular o intervalo entre vizinhos.",
      "Esticar os dois painéis adjacentes até cobrir a fresta."
    ],
    "why": "Uma peça deslocada aumenta um intervalo e reduz o seguinte. Alterar a largura contamina o módulo para futuras repetições.",
    "task": "Use o laboratório 05. Corrija a fileira e faça uma variante de oito módulos com passo de 1,25 m, adaptando também a largura das peças.",
    "proof": "Mostre a tabela de posições, o intervalo entre vizinhos e uma imagem em vista oblíqua.",
    "correct": 0
  },
  {
    "title": "A cidade muda a cada edição",
    "question": "Uma variação aleatória muda em todos os prédios ao inserir um ponto no começo da lista. O que investigar?",
    "answers": [
      "Aumentar a quantidade de cópias reais para fixar a aparência.",
      "Usar identificadores estáveis dos lotes na entrada de aleatoriedade e testar a inserção."
    ],
    "why": "Índices podem mudar com a ordem. Uma semente comum não garante estabilidade quando a identidade de cada ponto muda.",
    "task": "Distribua seis módulos como instâncias. Associe a cada lote um identificador persistente antes de reordenar. Compare os mesmos lotes após a inserção.",
    "proof": "Mostre os identificadores e valores preservados. Verifique se a geometria continuou instanciada.",
    "correct": 1
  },
  {
    "title": "Um plano acima do orçamento",
    "question": "O plano tem 120 quadros e 20 minutos para render. O piloto levou 14 segundos por quadro. O que testar?",
    "answers": [
      "Reduzir o custo do fundo, medir três quadros representativos e prever margem.",
      "Otimizar só o primeiro quadro e extrapolar sem testar os trechos mais pesados."
    ],
    "why": "O teto médio é 10 segundos por quadro antes da margem. Um quadro barato não representa transparências, simulações ou personagens que entram depois.",
    "task": "Escolha três quadros com complexidades distintas. Mude uma variável por vez. Registre tempo, memória, ruído e diferenças em tamanho final.",
    "proof": "Entregue previsão para os 120 quadros, pior caso observado, margem e região de imagem protegida.",
    "correct": 0
  },
  {
    "title": "A pista desaparece",
    "question": "A plateia entende o susto e não sabe o que o causou. Em qual etapa o ajuste custa menos?",
    "answers": [
      "Aumentar a quantidade de detalhes do cenário final.",
      "Rever o animatic em miniatura e testar duas durações para a pista."
    ],
    "why": "Se a direção do olhar e a duração não apresentam a pista, texturas podem disputar ainda mais a atenção.",
    "task": "Faça duas montagens de seis segundos com o mesmo total de quadros. Em uma delas, mantenha a pista visível por mais seis quadros.",
    "proof": "Registre o que espectadores viram primeiro e em que instante entenderam a reação.",
    "correct": 1
  },
  {
    "title": "Um pacote troca de sentido",
    "question": "O pacote segue pelo mesmo trilho em X. Depois do corte ele parece voltar. O que isolar?",
    "answers": [
      "Verificar de que lado do eixo cada câmera observa a trajetória.",
      "Inverter a animação do pacote após o corte."
    ],
    "why": "Cruzar o eixo pode inverter a direção projetada. Inverter a ação muda a lógica do mundo e disfarça o problema por um ângulo.",
    "task": "No laboratório 06, confira os quadros 23 a 26. Preserve a animação e mude apenas a segunda câmera. Crie outra versão cruzando o eixo de forma legível.",
    "proof": "Registre a direção de tela antes e depois, a planta das câmeras e a motivação da versão alternativa.",
    "correct": 0
  },
  {
    "title": "O objeto escorrega no vídeo",
    "question": "O erro médio do rastreamento é baixo, mas um objeto no fundo desliza. Qual teste merece prioridade?",
    "answers": [
      "Adicionar desfoque de movimento para mascarar a diferença.",
      "Testar pontos independentes em profundidades diferentes e revisar paralaxe, lente e rastros móveis."
    ],
    "why": "Um erro médio pode esconder uma região ruim ou uma solução sem informação de profundidade suficiente. A imagem deve ser validada onde o objeto aparece.",
    "task": "Filme sua mesa com deslocamento lateral. Reserve pontos fora da solução, teste um cubo perto e outro longe e compare começo, meio e fim.",
    "proof": "Entregue o pior desvio em pixels na resolução final e um teste com um marcador excluído da solução.",
    "correct": 1
  },
  {
    "title": "A textura não viajou",
    "question": "A cena funciona no computador de origem e abre rosa em outra máquina. Qual é o teste decisivo?",
    "answers": [
      "Abrir uma cópia da entrega em uma pasta isolada e verificar dependências, caminhos e caches.",
      "Gerar apenas um novo vídeo da cena no computador de origem."
    ],
    "why": "O render local pode depender de pastas que o destinatário não tem. Algumas simulações e vínculos exigem transporte próprio mesmo com recursos empacotados.",
    "task": "Monte uma entrega com mestre, plano e textura. Em uma cópia teste a ausência da textura, corrija a dependência e confira um quadro por plano.",
    "proof": "Apresente o inventário de dependências e o registro da abertura em pasta diferente por outra pessoa.",
    "correct": 0
  },
  {
    "title": "O plano que precisa de revisão",
    "question": "O filme está bonito, mas o revisor não consegue localizar o arquivo que produz o quadro 143. Qual decisão demonstra controle da entrega?",
    "answers": [
      "Gerar uma versão em resolução maior do filme inteiro.",
      "Rastrear o quadro até o plano e a versão, corrigir o trecho e demonstrar que o restante foi preservado."
    ],
    "why": "Uma entrega profissional precisa ser modificável. Identificar a origem, recalcular o intervalo necessário e conferir as emendas torna a revisão reproduzível.",
    "task": "Mapeie o quadro 143 do curta para sua cena, desloque uma reação por seis quadros sem alterar a duração e peça nova leitura a um revisor.",
    "proof": "Entregue filme, fontes, intervalo recalculado, antes e depois, tempo real e uma tarefa nova resolvida sem o arquivo anterior.",
    "correct": 1
  }
];
