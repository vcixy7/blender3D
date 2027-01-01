const projects = [
  {
    "title": "Banco de vitrine",
    "image": "media/banco-revisado.webp",
    "brief": "Modele sem abrir o banco da aula. O tampo mede 60 × 32 cm, tem 4 cm de espessura e chega a 48 cm do piso. Use quatro pés retos de 5 × 5 cm com as faces externas recuadas 3 cm de cada borda. Entregue o arquivo e duas vistas.",
    "change": "A vitrine mudou. Eleve o topo a 62 cm sem alterar a largura, a profundidade, a espessura nem o recuo. Guarde as duas versões.",
    "transfer": "Em cena vazia, construa uma base para projetor com topo de 54 × 38 cm a 40 cm do piso. Mantenha a espessura de 4 cm, pés de 5 × 5 cm e recuo de 3 cm. Entregue um desenho cotado ou três vistas com medidas.",
    "tests": [
      {
        "name": "Medidas",
        "check": "Confira tamanho e altura pelo topo do tampo. Admita até 1 mm de desvio neste exercício.",
        "drill": "Confira a altura do centro mais a metade da espessura. Isole o tampo antes de redimensionar e compare os três eixos.",
        "lesson": 1
      },
      {
        "name": "Apoios",
        "check": "Meça o limite inferior e o superior de cada pé. As quatro bases ficam em Z = 0 e os topos encostam no tampo, dentro de 1 mm.",
        "drill": "Num pé vertical com origem central, subtraia metade da altura de Z. Se houver folga só embaixo, ajuste comprimento e centro. Se as duas pontas se deslocaram juntas, ajuste a posição.",
        "lesson": 2
      },
      {
        "name": "Recuo",
        "check": "Em vista superior, mostre os quatro recuos nos dois eixos e a simetria em relação ao tampo.",
        "drill": "Meça da borda externa do pé até a borda do tampo. Do meio do tampo ao centro do pé, use meia largura menos o recuo e meia espessura do pé. Repita na profundidade.",
        "lesson": 2
      }
    ]
  },
  {
    "title": "O armário do caixa",
    "image": "media/props/aberta.webp",
    "brief": "Modele um armário de 80 × 45 × 90 cm com duas portas de abrir e uma prateleira removível. Mostre a frente fechada, um ângulo de 45° e o curso de 90° de cada folha.",
    "change": "A prateleira sobe 8 cm e uma porta ganha um puxador saliente. Preserve o corpo e os giros. Mostre a menor distância entre as partes móveis.",
    "transfer": "Construa um baú de ferramentas com tampa articulada, alça e bandeja interna removível. Teste a abertura até 105° com os objetos dentro.",
    "tests": [
      {
        "name": "Eixo de giro",
        "check": "Sobreponha três posições. O lado da dobradiça fica fixo e o móvel permanece parado.",
        "drill": "Isole uma folha. Marque dois pontos do eixo, posicione a origem na linha entre eles e gire só 10° antes de testar o curso todo.",
        "lesson": 6
      },
      {
        "name": "Folga",
        "check": "Passe pelo arco completo e identifique a posição de menor folga. Nenhuma peça atravessa o corpo.",
        "drill": "Em vista lateral, trace o arco do canto mais distante. Ajuste o eixo ou a folga de montagem antes de reduzir a porta.",
        "lesson": 6
      },
      {
        "name": "Acabamento",
        "check": "Mostre um reflexo contínuo nos cantos em close, com o modificador ativo e inativo.",
        "drill": "Compare duas cópias com a mesma luz rasante. Confira escala, largura do chanfro e normais em uma variável por vez.",
        "lesson": 8
      }
    ]
  },
  {
    "title": "Dois corredores, um kit",
    "image": "media/loja.webp",
    "brief": "Construa um pequeno depósito com um módulo de parede de 2 m, uma estante e uma luminária reutilizáveis. Reserve 1,20 m para circulação. Entregue planta e três câmeras com materiais.",
    "change": "Duplique a profundidade da sala com os mesmos módulos e troque a pintura das estantes de uma vez. Preserve o tamanho aparente da textura.",
    "transfer": "Monte uma plataforma de embarque com pilares, cobertura e placas. Repita os módulos em curva, com três distâncias de câmera e uma faixa livre de 1,20 m.",
    "tests": [
      {
        "name": "Encaixe",
        "check": "Mostre planta com dimensões e junções. Percorra o caminho com uma guia de 1,20 m sem obstruções.",
        "drill": "Crie dois módulos lado a lado e confira origens e tamanho do passo. Corrija o módulo antes de multiplicar cópias.",
        "lesson": 16
      },
      {
        "name": "UV e escala",
        "check": "Aplique um padrão quadriculado e compare faces de 1 m em dois módulos. Os quadrados mantêm forma e tamanho.",
        "drill": "Compare os objetos com escala aplicada em uma cópia. Ajuste proporções e densidade das ilhas antes de empacotar o mapa.",
        "lesson": 19
      },
      {
        "name": "Leitura espacial",
        "check": "Nas três câmeras distinguem-se o caminho, o destino e os obstáculos sem esconder junções no escuro.",
        "drill": "Desligue texturas, use luz neutra e veja miniaturas. Desloque primeiro as massas que se confundem com a passagem.",
        "lesson": 18
      }
    ]
  },
  {
    "title": "O último pacote",
    "image": "media/ritmo.webp",
    "brief": "Em 144 quadros a 24 fps, faça uma caixa leve cair de uma esteira, bater no chão e revelar que algo se move dentro dela. Sem texto nem som. Entregue duas montagens.",
    "change": "A caixa agora está pesada. Mantenha início, fim e câmera. Mude a preparação, o contato e a recuperação. Compare em tempo real.",
    "transfer": "Anime uma mala que escapa de uma mão e um fecho que continua balançando depois da parada. Faça duas versões de peso em seis segundos.",
    "tests": [
      {
        "name": "Peso",
        "check": "Marque os quadros de preparação, impacto e repouso. Peça a alguém que identifique a versão mais pesada sem ler o arquivo.",
        "drill": "Desenhe a altura a cada dois quadros perto do impacto. Varie a distância entre poses e a recuperação, mantendo a duração total.",
        "lesson": 24
      },
      {
        "name": "Contato",
        "check": "Mostre o último quadro antes do choque, o contato e o primeiro depois. O piso não é atravessado.",
        "drill": "Observe em perfil e isole a posição vertical. Corrija a curva entre as chaves antes de polir as rotações.",
        "lesson": 23
      },
      {
        "name": "Ritmo",
        "check": "As duas montagens mantêm 144 quadros e deixam a ação principal legível. Localize a pausa decisiva.",
        "drill": "Faça uma cópia com poses sustentadas. Desloque a pausa em quatro quadros e compense no plano seguinte. Compare sem áudio.",
        "lesson": 26
      }
    ]
  },
  {
    "title": "O carregador",
    "image": "media/lia/lia-corpo.jpg",
    "brief": "Crie uma figura humana adulta sustentando uma caixa contra o quadril. Modele em massas simples, depois refine mãos e ombros. Entregue frente, perfil, costas e giro em argila.",
    "change": "Transfira a carga para o lado oposto e altere a altura da pega. Preserve as proporções do corpo. Mostre como o apoio mudou.",
    "transfer": "Use nova referência autorizada para modelar uma pessoa adulta erguendo um balde do chão. Compare o instante anterior ao esforço com a postura ereta.",
    "tests": [
      {
        "name": "Proporções",
        "check": "Marque crânio, caixa torácica, pelve e joelhos nas vistas. Compare três razões medidas na referência e na escultura.",
        "drill": "Apague os detalhes em uma cópia visual. Reduza a figura a três volumes e verifique largura, profundidade e inclinação separadamente.",
        "lesson": 27
      },
      {
        "name": "Equilíbrio",
        "check": "Mostre os pés e o deslocamento do tronco em relação à carga. Explique como o peso combinado se sustenta na pose parada.",
        "drill": "Desenhe a área de apoio na planta. Compare uma pose sem caixa e outra carregada, alterando os ângulos da pelve e do tórax.",
        "lesson": 28
      },
      {
        "name": "Anatomia funcional",
        "check": "No giro, clavícula, ombro, cotovelo e punho formam uma cadeia coerente e os dedos apoiam a carga.",
        "drill": "Modele primeiro o arco da mão como uma luva. Reposicione o polegar e confirme o contato em perfil antes de separar dedos.",
        "lesson": 30
      }
    ]
  },
  {
    "title": "A decisão de Lia",
    "image": "media/lia/lia-reacao.jpg",
    "brief": "Com a arte original como referência, reconstrua Lia em uma malha sua. Faça um plano de 72 quadros em que ela reconhece uma pessoa e decide não acenar. Entregue três vistas neutras e uma prévia muda.",
    "change": "A câmera passa para o perfil oposto. Preserve a identidade e a leitura da decisão sem recorrer à presilha ou a uma fala.",
    "transfer": "Crie uma nova atendente com proporções e penteado diferentes. Em 72 quadros, mostre que recebeu uma boa notícia e tentou disfarçar. Inclua três vistas e uma reação silenciosa.",
    "tests": [
      {
        "name": "Identidade",
        "check": "Compare largura do maxilar, inclinação dos olhos e volume do crânio em frente, perfil e três quartos. Separe o que é observado do que foi inventado.",
        "drill": "Iguale a câmera à referência antes de editar o rosto. Cubra cabelo e materiais e ajuste duas distâncias de cada vez.",
        "lesson": 38
      },
      {
        "name": "Silhueta",
        "check": "As mechas, a cabeça e os ombros continuam separados na virada. Mostre a imagem reduzida e sem cor.",
        "drill": "Agrupe os fios em massas grandes. Abra espaço onde as pontas se confundem com o nariz ou os ombros, depois confira de costas.",
        "lesson": 39
      },
      {
        "name": "Intenção",
        "check": "Registre o primeiro quadro em que alguém percebe a mudança. Mostre o gesto antes, durante e depois da interrupção.",
        "drill": "Bloqueie apenas olhar, cabeça e mão em três poses. Retire o detalhe facial e reveja o intervalo entre perceber e agir.",
        "lesson": 40
      }
    ]
  },
  {
    "title": "A manga que denuncia o rig",
    "image": "media/braco.webp",
    "brief": "Construa um braço articulado com ombro e mão. Teste repouso, 45°, 90°, flexão máxima confortável e alcance acima da cabeça. Mostre a malha em movimento e uma correção acionada pela pose.",
    "change": "Durante a flexão, acrescente uma rotação do antebraço que deixe a palma para cima. Mantenha a posição da mão no puxador no fim da ação.",
    "transfer": "Faça uma perna com calçado. Teste cinco poses do apoio ao agachamento, com o pé plantado. Construa uma correção de joelho e mostre a transição em vídeo.",
    "tests": [
      {
        "name": "Fluxo de malha",
        "check": "Apresente a malha neutra e dobrada. Na região da dobra, identifique onde a pele comprime e onde alonga, sem inversões visíveis.",
        "drill": "Em uma cópia de baixa densidade, dobre apenas a articulação central. Afaste os anéis comprimidos e reposicione os polos que formam pinças.",
        "lesson": 101
      },
      {
        "name": "Volume e pesos",
        "check": "Compare a mesma vista sem correção e com correção. Registre onde o volume se perde em um extremo e em dois quadros intermediários.",
        "drill": "Isole o osso que arrasta a região errada. Corrija a distribuição dos pesos e teste novamente antes de esculpir um corretivo.",
        "lesson": 102
      },
      {
        "name": "Controle",
        "check": "A correção cresce e desaparece sem salto. A extremidade mantém o alvo de contato sem deslize no trecho marcado.",
        "drill": "Desligue temporariamente o corretivo e confira o pivô e o alvo. Reative e teste a influência em 0, metade e máximo do arco.",
        "lesson": 51
      }
    ]
  },
  {
    "title": "O predador do forro",
    "image": "media/vigia/vigia6.jpg",
    "brief": "Desenhe uma criatura inédita adaptada a um vão baixo. Faça-a atravessar uma abertura de 90 cm em 96 quadros a 24 fps. Entregue silhueta, esqueleto, apoio das garras e prévia clara.",
    "change": "A altura disponível cai para 70 cm. Refaça postura e ordem de passagem dos membros sem reduzir o tamanho do personagem.",
    "transfer": "Projete outra espécie que se espreme entre duas colunas verticais. O obstáculo muda de eixo. Mostre quatro segundos de avanço, hesitação e saída.",
    "tests": [
      {
        "name": "Escala",
        "check": "Inclua cotas do vão e da criatura sem deformação. A silhueta identifica cabeça e membros mesmo em miniatura.",
        "drill": "Coloque uma régua na cena e trabalhe só com blocos. Teste os dois extremos do gargalo na vista mais reveladora.",
        "lesson": 53
      },
      {
        "name": "Travessia",
        "check": "Mostre a malha deformada nos cinco quadros mais estreitos. Membros e corpo não atravessam o vão.",
        "drill": "Retire temporariamente adereços. Ajuste o arco do tórax, depois o cotovelo ou joelho que invade a parede. Confira em câmera lateral.",
        "lesson": 57
      },
      {
        "name": "Ameaça",
        "check": "O apoio sustenta o deslocamento e uma pausa muda o sentido da ação sem depender da escuridão.",
        "drill": "Trave a câmera e deixe a luz neutra. Marque em que quadro cada garra ganha ou perde contato. Mova o tronco em relação a esses pontos.",
        "lesson": 58
      }
    ]
  },
  {
    "title": "Uma resposta ensaiada",
    "image": "media/pratica/olhar.webp",
    "brief": "Grave uma fala própria de 8 a 12 segundos. Anime alguém que diz estar tranquilo enquanto tenta esconder um papel. Entregue referência, poses marcadas e versão final. Declare a origem do rig.",
    "change": "A pessoa quase acredita na própria fala. Reduza os movimentos das mãos à metade e passe a hesitação para o olhar. Preserve a gravação.",
    "transfer": "Com outra gravação, mostre alguém oferecendo ajuda enquanto recua. Mude o ângulo e reconstrua as poses. Teste o que se entende com e sem som.",
    "tests": [
      {
        "name": "Subtexto",
        "check": "Registre a interpretação de uma pessoa sem revelar sua intenção. Aponte a pose em que gesto e fala divergem.",
        "drill": "Congele três poses sem áudio. Refaça a linha de ação da pose mais ambígua antes de editar sobrancelhas.",
        "lesson": 67
      },
      {
        "name": "Contato e peso",
        "check": "Mostre o contato do objeto ou do pé por pelo menos três quadros consecutivos e o deslocamento de peso no corpo.",
        "drill": "Marque no cenário a posição do apoio. Compare a trajetória da pelve com o pé e corrija o ciclo de contato antes dos dedos.",
        "lesson": 64
      },
      {
        "name": "Fala",
        "check": "Na gravação e no vídeo, identifique duas articulações e a pausa. Reproduza em velocidade normal para conferir sincronismo.",
        "drill": "Escolha uma sílaba forte e uma transição suave. Anime primeiro a mandíbula e o fechamento necessário, só depois as formas intermediárias.",
        "lesson": 68
      }
    ]
  },
  {
    "title": "A volta do casaco",
    "image": "media/pratica/tecido.webp",
    "brief": "Anime em 96 quadros uma pessoa que gira e freia com casaco curto e cabelo preso. Faça duas simulações comparáveis. Guarde as configurações e uma prévia sem material.",
    "change": "O casaco agora é de lona pesada. Preserve a animação do corpo e os pontos de fixação. Evidencie a diferença na dobra e no tempo de parada.",
    "transfer": "Crie uma bolsa de pano com alça e lenço presos à bicicleta que freia. Teste dois materiais e mostre o movimento depois que o suporte para.",
    "tests": [
      {
        "name": "Fixação",
        "check": "Mostre início, pico e repouso. Os pontos presos acompanham o suporte, enquanto a parte livre oscila.",
        "drill": "Reproduza só 24 quadros em uma malha simples. Inspecione o grupo de fixação e confira se o suporte já se move no primeiro quadro.",
        "lesson": 72
      },
      {
        "name": "Colisões",
        "check": "Examine quadro a quadro a região de contato mais rápida, inclusive por trás. Registre o pior quadro sem esconder a interseção.",
        "drill": "Verifique primeiro a escala e as penetrações no repouso. Depois altere uma configuração de colisão por vez e recalcule o trecho.",
        "lesson": 73
      },
      {
        "name": "Material e cache",
        "check": "Compare a mesma câmera e a mesma ação em dois materiais. Registre o atraso do tecido e confirme que a simulação reabre.",
        "drill": "Separe as versões e seus caches. Faça uma cópia mudando só a rigidez e compare o número de oscilações até a parada.",
        "lesson": 107
      }
    ]
  },
  {
    "title": "Luz de emergência",
    "image": "media/pratica/camera.webp",
    "brief": "Ilumine uma bancada com uma chave e um aviso. Mostre a mudança da luz da janela para uma lâmpada de emergência em 72 quadros. Entregue três testes, sequência de imagens e montagem.",
    "change": "A energia só cai 12 quadros mais tarde. Preserve o fim e o enquadramento. Recalcule apenas os quadros afetados e verifique as duas emendas.",
    "transfer": "Em uma garagem, revele uma ferramenta com a passagem de um farol. Mude a lente e teste uma interrupção planejada no meio do render. Entregue os mesmos 72 quadros.",
    "tests": [
      {
        "name": "Leitura",
        "check": "Em miniatura e em cinza, o ponto de atenção continua visível antes e depois da transição. Identifique a luz que o revela.",
        "drill": "Ligue uma fonte de cada vez. Mude posição e tamanho da principal antes de compensar tudo na exposição.",
        "lesson": 76
      },
      {
        "name": "Continuidade",
        "check": "Compare o último quadro antes da mudança, o primeiro depois e o fim. Explique variações de cor, foco e brilho.",
        "drill": "Use exposição e transformação de visualização fixas no teste. Compare os arquivos exportados com o mesmo gerenciamento de cor.",
        "lesson": 77
      },
      {
        "name": "Recuperação",
        "check": "Mostre 72 imagens numeradas sem buraco nem quadro repetido por engano. Registre tempo por quadro e teste retomada em outra pasta.",
        "drill": "Renderize primeiro cinco quadros. Interrompa em uma cópia, confira o último arquivo íntegro e retome pelo próximo número.",
        "lesson": 78
      }
    ]
  },
  {
    "title": "A chave de reserva",
    "image": "media/pratica/recibo.webp",
    "brief": "Dirija um curta original de 20 s a 24 fps. Uma pessoa encontra uma chave, percebe que está sendo observada e a deixa para trás. Limite-se a três planos, sem diálogo. Guarde animatic e montagem.",
    "change": "Elimine o plano do meio. Transfira a descoberta para o som ambiente próprio ou o olhar e preserve os 480 quadros. Compare as duas leituras.",
    "transfer": "Faça um estudo independente de oito segundos com uma entrega recusada em outro local. Use um gesto diferente e apresente o filme junto de um resumo visual do processo.",
    "tests": [
      {
        "name": "História",
        "check": "Peça a uma pessoa que conte o que mudou e por quê. Registre a resposta e a primeira ambiguidade, sem antecipar o enredo.",
        "drill": "Reencene com caixas e imagens paradas. Localize a informação que sumiu e mude o enquadramento antes de renderizar de novo.",
        "lesson": 80
      },
      {
        "name": "Montagem",
        "check": "Marque a posição dos olhos, o sentido da ação e o estado do objeto em cada corte. Confirme a duração pedida.",
        "drill": "Exiba o par de quadros ao redor do corte. Faça um mapa do eixo e use um plano neutro ou realinhe a câmera se o olhar inverter.",
        "lesson": 113
      },
      {
        "name": "Entrega",
        "check": "Mostre filme, animatic e duas decisões de produção com comparações lado a lado. Identifique os elementos de sua autoria.",
        "drill": "Abra a cópia entregue em outra pasta, teste um quadro de cada plano e escreva o caminho para localizar cada ativo usado.",
        "lesson": 83
      }
    ]
  },
  {
    "title": "O refletor de inspeção",
    "image": "media/pratica/gt4.webp",
    "brief": "Modele um refletor portátil para o close da lataria de um veículo. Inclua carcaça com aberturas, lente e suporte articulado. Entregue uma versão para o close e outra para o fundo, com contagem de triângulos e vistas da malha.",
    "change": "A lente fica 25% mais larga. Preserve o encaixe do suporte e o centro do facho. Mostre a mudança com uma faixa de luz sobre as superfícies.",
    "transfer": "Construa um retrovisor com lente, carcaça e base articulada. Trabalhe a partir de outra referência. Faça versões para close e plano aberto, com teste de reflexo.",
    "tests": [
      {
        "name": "Continuidade",
        "check": "Desloque uma faixa clara sobre as curvaturas. Mostre em vídeo se há ondulações junto a furos, junções e quinas.",
        "drill": "Desligue os recortes numa cópia. Se o reflexo melhorar, redirecione os cortes no trecho mais plano e teste com a subdivisão final.",
        "lesson": 87
      },
      {
        "name": "Construção",
        "check": "Mostre a pilha de modificadores, uma seção do encaixe e uma rotação sem colisão. A revisão não destrói o funcionamento.",
        "drill": "Teste primeiro as folgas com peças simples e sem chanfro. Reative cada modificador conferindo a silhueta e a espessura.",
        "lesson": 88
      },
      {
        "name": "Custo em tela",
        "check": "Com a resolução e a câmera de destino, compare triângulos, tempo de render e relevo na versão leve. Explique onde a diferença é visível.",
        "drill": "Compare a luz rasante em ambas as versões. Confira o UV e o mapa de normais antes de recolocar geometria na superfície plana.",
        "lesson": 90
      }
    ]
  },
  {
    "title": "Dois retratos, uma história",
    "image": "media/pratica/animal.webp",
    "brief": "Modele um busto humano adulto e um cão em argila observando a mesma coisa. Use referências autorizadas e guarde um ângulo sem consultar para testar a semelhança. Mostre três vistas e o teste reservado.",
    "change": "O ponto de interesse passa do chão para acima dos olhos. Mude o pescoço e a orientação do crânio sem perder a identidade dos dois.",
    "transfer": "Esculpa outro adulto e um felino em atitude de repouso. Reserve um ângulo de cada referência. Faça a comparação antes de acrescentar cabelo ou pelo.",
    "tests": [
      {
        "name": "Semelhança",
        "check": "Na vista reservada, compare três marcos do rosto com a referência e localize o maior desvio. Guarde a primeira sobreposição.",
        "drill": "Iguale perspectiva e tamanho da cabeça. Ajuste a caixa craniana e o plano do focinho ou maxilar antes dos olhos e rugas.",
        "lesson": 91
      },
      {
        "name": "Estrutura",
        "check": "Indique como o crânio se apoia no pescoço dos dois modelos. Mostre em perfil e por trás as massas que sustentam a pose.",
        "drill": "Reconstrua pescoço e cintura escapular com volumes grandes. Compare a inserção na base do crânio e o espaço até a mandíbula.",
        "lesson": 93
      },
      {
        "name": "Espécie e gesto",
        "check": "Sem cores nem pelo, a espécie e a direção da atenção ou do repouso ficam claras em silhueta. Explique duas diferenças anatômicas.",
        "drill": "Trace coluna, caixa torácica e orientação das orelhas numa nova referência da espécie. Revise os volumes que dependiam da pelagem.",
        "lesson": 95
      }
    ]
  },
  {
    "title": "A pele e o verniz",
    "image": "media/pratica/close.webp",
    "brief": "Em um retrato adulto, aproxime um objeto laqueado da face. Mostre pele e verniz sob luz ampla e sob luz pequena. Guarde cor base, resposta especular e resultado completo pela mesma câmera.",
    "change": "O plano vira um close lateral com luz fria. Mantenha os mapas de cor e descubra o que precisa mudar no material e o que vem da iluminação.",
    "transfer": "Em outra escala de câmera, produza uma mão adulta segurando uma peça de cerâmica fosca. Troque o lado da luz. Mostre sua separação entre pigmento, relevo e reflexão.",
    "tests": [
      {
        "name": "Separação",
        "check": "Na comparação com a luz invertida, brilhos e sombras ligados à fonte mudam de lugar. Identifique quais marcas são do pigmento.",
        "drill": "Desligue rugosidade variável e relevo em cópias separadas. Remova da cor base a sombra que permaneceu pintada sem intenção.",
        "lesson": 96
      },
      {
        "name": "Escala",
        "check": "Mostre o efeito do microdetalhe de perto e de longe. A textura não cintila e a pele preserva seus volumes maiores.",
        "drill": "Confira dimensões da cabeça ou mão. Reduza o relevo até o contorno não parecer áspero à distância do plano e teste em movimento.",
        "lesson": 98
      },
      {
        "name": "Coerência",
        "check": "Compare os dois materiais sob as mesmas luzes com exposição fixa. É possível distingui-los pelo reflexo mesmo em cinza.",
        "drill": "Substitua ambos por cor neutra de brilho semelhante e ajuste a largura do reflexo por material. Devolva a cor e repita a comparação.",
        "lesson": 100
      }
    ]
  },
  {
    "title": "A caixa no alto",
    "image": "media/pratica/topologia.webp",
    "brief": "Crie um rig de corpo inteiro para colocar uma caixa numa estante acima dos ombros em 120 quadros. Inclua preensão, mudança de apoio e expressão de esforço. Entregue a ação e um vídeo da malha.",
    "change": "A caixa escapa de uma das mãos por oito quadros. Recupere o contato, preserve a duração e mostre as correções de ombro e punho.",
    "transfer": "Com outro personagem e outras proporções, puxe uma mala presa sob um banco. O peso muda quando ela se solta. Inclua esforço facial e revisão da malha em movimento.",
    "tests": [
      {
        "name": "Cadeia de contato",
        "check": "Identifique em quais quadros cada mão sustenta a carga. Mostre os pés e as mudanças de controle sem saltos.",
        "drill": "Congele o objeto e confira punho e dedos em relação a ele. Iguale as poses antes da troca entre IK e FK. Reative a carga e reveja os apoios.",
        "lesson": 104
      },
      {
        "name": "Deformação",
        "check": "Apresente ombro, cotovelo e quadril em repouso, meio do arco e extremo, com e sem corretivo. Teste também uma pose não usada na criação.",
        "drill": "Isole rotação e torção. Ajuste pesos e ossos de distribuição antes de associar o corretivo à pose. Revise a volta ao repouso.",
        "lesson": 103
      },
      {
        "name": "Atuação",
        "check": "Mostre duas ações faciais combinadas no pico do esforço. Confira contato das pálpebras, cantos da boca e reação ao alívio de peso.",
        "drill": "Teste cada expressão sozinha e em combinação na mesma câmera. Corrija apenas o conflito da combinação e repita na ação completa.",
        "lesson": 105
      }
    ]
  },
  {
    "title": "Uma rajada na feira",
    "image": "media/pratica/tecido.webp",
    "brief": "Faça um quarteirão modular com oito barracas, lonas e duas faixas ao vento. Simule o primeiro plano e simplifique o fundo. Entregue 96 quadros, planta, memória disponível e tempo médio de três quadros.",
    "change": "Dobre o número de barracas. Mantenha a câmera, o ritmo da rajada e a qualidade do primeiro plano. O tempo médio dos três quadros pode crescer até 25% neste teste.",
    "transfer": "Construa um terminal com módulos de cobertura, placas suspensas e passageiros em silhueta. Compare oito e dezesseis módulos sob uma rajada usando o mesmo limite de custo.",
    "tests": [
      {
        "name": "Distribuição",
        "check": "Altere o número de módulos sem bloquear corredores nem gerar sobreposições. Mostre planta e close dos limites.",
        "drill": "Isole três módulos. Verifique origem, intervalo, variação de escala e região de exclusão antes de aumentar a quantidade.",
        "lesson": 110
      },
      {
        "name": "Simulação",
        "check": "Mostre três instantes de fixação e deslocamento. Confirme que o cache corresponde à versão entregue e que o vento tem direção coerente.",
        "drill": "Calcule uma única peça e reveja seus contatos. Salve uma versão de cache por configuração. Reutilize movimento só fora do foco.",
        "lesson": 108
      },
      {
        "name": "Desempenho",
        "check": "Compare os mesmos três quadros e configurações antes e depois. Informe a razão das médias e o efeito visual de cada economia.",
        "drill": "Faça um teste com instâncias e outro com simulação só na área visível. Meça cada troca separada e confira a imagem no tamanho final.",
        "lesson": 111
      }
    ]
  },
  {
    "title": "O aviso que chegou tarde",
    "image": "media/hero.webp",
    "brief": "Produza um curta inédito de 20 a 45 s a 24 fps. Uma pessoa tenta impedir uma criatura de levar um objeto e descobre que o perigo estava no ambiente. Defina prazo, resolução e três a seis planos. Entregue filme, fontes, três estudos de processo e relatório de custo.",
    "change": "Antecipe a revelação em meio segundo, preserve a duração e substitua o plano mais caro. Entregue lista de quadros afetados, custo antes e depois e uma resposta à crítica de outro artista.",
    "transfer": "Depois de duas semanas, use outro cenário, personagem e linguagem visual. Faça um plano novo de oito segundos a 24 fps em que o objeto, e não a criatura, cria a ameaça. Registre uma revisão solicitada por outra pessoa e entregue os fontes.",
    "tests": [
      {
        "name": "Direção",
        "check": "Exiba sem explicar a trama. Guarde o relato do espectador e o quadro da revelação. Confira orientação, iluminação e estado dos objetos nos cortes ou na trajetória da câmera.",
        "drill": "Assista ao animatic sem som e escolha o primeiro instante ambíguo. Refaça só a passagem crítica, teste com outra pessoa e compare relatos.",
        "lesson": 113
      },
      {
        "name": "Execução",
        "check": "Mostre três estudos do processo, cobrindo forma e malha, movimento e contato, luz e composição. Inclua um teste sob luz neutra e o pior quadro corrigido.",
        "drill": "Desmonte o trecho fraco em argila, malha, prévia e composição. Corrija a primeira etapa onde o defeito aparece. Revalide os quadros vizinhos.",
        "lesson": 116
      },
      {
        "name": "Repasse",
        "check": "Em uma pasta nova, outra pessoa consegue abrir os fontes e gerar um quadro sem recursos ausentes. Registre dependências, autoria, prazo previsto, tempo real e custo de render.",
        "drill": "Entregue uma cópia com caminhos portáveis, créditos e instruções de reprodução. Peça que alguém execute a abertura e anote onde precisou de ajuda.",
        "lesson": 115
      }
    ]
  }
];
