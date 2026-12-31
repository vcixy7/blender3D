const shortcuts=`G|Mover a seleção|Vista 3D · Objeto ou Edição|Escolha Move na barra lateral esquerda. G, X, 2, Enter desloca duas unidades em X.
R|Girar a seleção|Vista 3D · Objeto ou Edição|Use Rotate. R, Z, 90, Enter gira um quarto de volta no eixo vertical.
S|Mudar o tamanho|Vista 3D · Objeto ou Edição|Use Scale. S, 0.5, Enter reduz à metade. Para alterar só a altura, pressione Z depois do S.
N|Abrir ou fechar a barra de valores|Vista 3D|Vá em View › Sidebar. A aba Item permite digitar dimensões e posição exatas.
T|Mostrar a barra de ferramentas à esquerda|Vista 3D|View › Toolbar. Outros editores atribuem outra função à mesma tecla.
Tab|Alternar entre modo Objeto e Edição|Vista 3D · Malha selecionada|Use o seletor de modos no topo esquerdo da área. Objeto move a peça inteira. Edição muda sua forma.
Shift+A|Adicionar um objeto|Vista 3D · Objeto|Abra Add › Mesh. Dentro do modo Edição, a nova geometria fará parte da mesma malha.
Shift+D|Duplicar sem vincular a malha|Vista 3D · Objeto|Object › Duplicate Objects. Pressione X e digite a distância para posicionar o novo pé da mesa.
Alt+D|Duplicar compartilhando a malha|Vista 3D · Objeto|Object › Duplicate Linked. Edite um dos objetos em Edit Mode para conferir o vínculo.
Ctrl+A|Abrir opções para aplicar transformações|Vista 3D · Objeto|Object › Apply › Scale zera a diferença de escala, que passa a 1, mantendo as medidas. Teste antes do rig.
Ctrl+P|Criar uma relação de parentesco|Vista 3D · Objeto|Object › Parent. Selecione primeiro o filho e por último o pai. Para peças rígidas já posicionadas use Object (Keep Transform).
Alt+G|Limpar a localização|Vista 3D · Objeto|Object › Clear › Location. Em objetos com pai, o valor é relativo ao pai.
Alt+R|Limpar a rotação|Vista 3D · Objeto|Object › Clear › Rotation. Uma porta sem rotação volta à orientação de repouso.
A|Selecionar tudo que está disponível|Vista 3D|Select › All. O modo atual decide se você seleciona peças ou componentes.
X|Abrir as opções de exclusão|Vista 3D · Edição|Mesh › Delete. Excluir faces e dissolver arestas têm efeitos diferentes sobre o preenchimento.
1|Ativar seleção de vértices|Edição · Fila superior de números|Clique no ícone de ponto no cabeçalho. O teclado numérico muda a vista.
2|Ativar seleção de arestas|Edição · Fila superior de números|Clique no ícone de linha no cabeçalho. Use sobre uma malha.
3|Ativar seleção de faces|Edição · Fila superior de números|Clique no quadrado de seleção no cabeçalho. Marque uma face para testar o recuo.
E|Extrudar a região selecionada|Vista 3D · Edição|Use Extrude Region. Esc durante o deslocamento pode deixar uma extrusão sobreposta. Desfaça o comando se foi acidental.
I|Criar uma borda interna|Edição · Face selecionada|Face › Inset Faces. Crie a moldura antes de empurrar o centro para dentro.
Ctrl+R|Inserir um corte em anel|Vista 3D · Edição|Use Loop Cut. Passe sobre uma faixa de quadriláteros. Clique e depois use o botão direito para centralizar.
Ctrl+B|Chanfrar arestas selecionadas|Vista 3D · Edição|Edge › Bevel Edges. A rodinha ajusta os segmentos. Um modificador Bevel permite experimentar sem alterar a malha base.
F|Preencher uma abertura|Vista 3D · Edição|Vertex › New Edge/Face from Vertices. Selecione quatro cantos conectados de uma abertura simples.
M|Abrir as opções de mesclagem|Vista 3D · Edição|Mesh › Merge. Teste By Distance em uma cópia com distância pequena para evitar colapsar a boca.
Shift+N|Recalcular normais para fora|Edição · Faces selecionadas|Mesh › Normals › Recalculate Outside. Confira Face Orientation. Superfícies abertas podem exigir ajuste manual.
Alt+Z|Alternar a visão de raio X|Vista 3D · Sólido|Use o ícone de dois quadrados sobrepostos. Desligue depois de selecionar através da malha.
O|Alternar edição proporcional|Vista 3D · Edição|Clique no círculo de Proportional Editing e ajuste o raio com a rodinha durante o movimento.
U|Abrir as opções de mapeamento UV|Vista 3D · Edição|Menu UV. Depois de marcar costuras, selecione as faces e use uma opção Unwrap.
F2|Renomear o objeto ativo|Vista 3D · Objeto|No Outliner, clique duas vezes no nome e confirme com Enter.
F3|Buscar um comando pelo nome|Blender · Teclas padrão|Edit › Menu Search. Deixe o ponteiro na área onde quer executar o comando.
Ctrl+Shift+S|Salvar o arquivo com outro nome|Blender|File › Save As. Incremente o número de versão antes de testar uma mudança destrutiva.
Ctrl+Z|Desfazer a última edição|Blender|Edit › Undo. A navegação da vista normalmente não entra nessa pilha.
Shift+S|Abrir o menu de encaixe do cursor e seleção|Vista 3D|Object › Snap. Cursor to World Origin leva o cursor 3D ao centro do mundo.
K|Abrir o menu de inserção de chaves|Vista 3D · Objeto no Blender 4.5|Object › Animation › Insert Keyframe Menu. Escolha Location, Rotation ou Scale conforme o movimento.
Espaço|Reproduzir ou pausar a animação|Timeline · Configuração padrão|Use o botão triangular de reprodução da Timeline. A ação de Espaço pode ter sido personalizada.
F12|Renderizar o quadro atual|Blender|Render › Render Image. Para guardar o resultado use Image › Save As no editor de imagem.
Ctrl+F12|Renderizar a animação|Blender|Render › Render Animation. Confira primeiro o intervalo e a pasta da sequência de imagens.
Ctrl+Espaço|Maximizar ou restaurar a área sob o ponteiro|Blender|Use View › Area › Toggle Maximize Area. Repita para voltar ao layout anterior.`.split('\n').map(t=>t.split('|'));
