# Ateliê 3D · Blender para animação no universo DIEP

![Lia no Mercado Lua](media/hero.webp)

Comece com o cubo inicial, construa o Mercado Lua e dirija um curta de suspense. A trilha interativa reúne **117 aulas em 18 módulos**, 523 etapas e 13 práticas de estúdio com mais 64 etapas. Há também 38 atalhos para treinar e 130 referências.

[Baixar o curso inteiro](https://github.com/vcixy7/blender3D/archive/refs/heads/main.zip) · [Baixar os 17 modelos](./files/modelos.zip?raw=true) · [Abrir a apostila](./Blender_DIEP.pdf) · [Ver a virada da Lia](./media/pratica/virada.mp4?raw=true)

## Abrir o curso no computador

1. Extraia o ZIP do curso inteiro. Abra a pasta que contém `index.html` e `iniciar.py`.
2. Com Python 3.9 ou mais recente instalado, abra o terminal nessa pasta. No Windows, digite `py iniciar.py`. No macOS ou Linux, use `python3 iniciar.py`. O programa usa somente a biblioteca padrão.
3. O curso abrirá em [127.0.0.1 na porta 8000](http://127.0.0.1:8000/). Mantenha o terminal aberto durante a sessão. Para encerrar, pressione Ctrl+C nele.
4. Escolha **Começar curso**. Reserve 15 minutos para selecionar, orbitar, reenquadrar e salvar o primeiro cubo. O aplicativo lê `curso.json` pelo servidor local. Abrir somente o HTML por duplo clique pode bloquear essa leitura.

O site local funciona sem internet para as aulas, imagens, clipes e modelos incluídos. As referências externas exigem conexão e algumas são pagas. Os 11 vídeos locais são estudos visuais sem narração. Os modelos foram testados no Blender 4.3.2. A trilha também orienta quem usa 4.5 LTS com mapa de teclas padrão.

**Transferência de progresso.** Na versão que você já usa, abra Caderno e escolha **Baixar backup**. Na outra versão use **Importar backup**. Cada endereço e navegador mantém seus próprios registros. As notas, revisões e avaliações não são enviadas para o GitHub. Guarde as cenas que você editar em uma pasta à parte.

## Academia e pesquisa

A página **Academia** inclui a primeira semana, plano de prática de 1.200 h (estimativa), visualizador de malha, desafios de revisão e glossário. As 31 aulas adicionais aprofundam topologia, anatomia, materiais, rigging, simulações e cinema. Veja [pesquisa curricular](./PESQUISA.md), fontes e ligação de cada tema à prática. O [laboratório de diagnóstico](./files/17_Diagnostico_malha.blend?raw=true) inclui três falhas intencionais e comparação de subdivisão. As avaliações são autoavaliações. Livros e cursos externos pagos são opcionais.

## Práticas de estúdio

| O que praticar | Arquivos de referência |
| --- | --- |
| Semelhança, escultura, mechas, pintura e atuação | [Busto da Lia](./files/Lia_Retrato.blend?raw=true) · [Três vistas](./media/pratica/vistas.webp) · [Argila](./media/pratica/gesso.webp) |
| Retrato, pintura UV e resposta da pele à luz | [Máscaras](./files/Estudo_Pele.blend?raw=true) · [Close](./media/pratica/close.webp) |
| Carroceria e objetos para primeiro plano | [Maré GT](./files/Mare_GT.blend?raw=true) · [Bloco](./media/pratica/gt1.webp) · [Acabamento](./media/pratica/gt4.webp) |
| Animal, criatura e peso | [Estudo canino](./media/pratica/animal.webp) · [O Vigia](./files/Vigia.blend?raw=true) |
| Figurino e colisões | [Pano em movimento](./media/demo4.mp4?raw=true) · [Cena editável](./files/04_Pano_e_colisao.blend?raw=true) |

Em **Práticas**, arraste o divisor sobre a imagem ou escolha **Sobrepor** para avaliar o seu render. Termine com *Plantão da madrugada*, um plano de 192 quadros com um pedido de revisão. A avaliação é feita pelo estudante.

As capas e as pranchas de conceito são ilustrações geradas. O busto da Lia é uma interpretação 3D para um close, com olhar e virada de cabeça. Ele não possui um rig corporal completo. O cupê é um estudo externo. A máscara demonstra o material da pele.

## Organização

- [index.html](./index.html), [atelier.js](./atelier.js), [estilo.css](./estilo.css) e [teclas.js](./teclas.js) compõem a interface.
- [curso.json](./curso.json) contém as aulas, as atividades, os critérios de entrega e as referências.
- [files](./files) reúne os arquivos editáveis e o pacote de modelos. [media](./media) contém as imagens, os vídeos, as fontes e suas licenças.
- A apostila original de 86 páginas tem 64 aulas e uma numeração própria. A sequência ampliada está no site.

## Material original dos cinco laboratórios

[**Baixar as cinco cenas em ZIP**](./Blender_DIEP_Laboratorios.zip?raw=true) · [Abrir o caderno de 86 páginas](./Blender_DIEP.pdf) · [Ver a demonstração de 56 segundos](./Blender_DIEP_Demonstracao.mp4?raw=true)

### Comece pelo Mercado Lua

1. Extraia o ZIP e abra `01_Mercado_Lua.blend` no Blender. Os arquivos foram criados na versão **4.3.2** e dispensam complementos e texturas externas.
2. Pressione **Espaço** para reproduzir a cena. Compare a posição da porta nos quadros 28, 51 e 69.
3. Vá ao quadro 50 e pressione **F12** para ver a iluminação e os materiais. Salve uma cópia antes de editar.

O caderno apresenta os laboratórios nas páginas 6 e 7. Para acompanhar as aulas desde o início, abra a planta do beco na página 8.

### Cenas individuais

Todas as cenas rodam a 24 quadros por segundo. Cada arquivo pode ser aberto separadamente.

| Cena | Quadros | O que observar |
| --- | ---: | --- |
| [01 · Mercado Lua](./Laboratorios/01_Mercado_Lua.blend?raw=true) | 96 | A porta desliza enquanto a câmera muda a distância focal de 39 para 44 mm. |
| [02 · Três ritmos](./Laboratorios/02_Ritmo_24_12_8.blend?raw=true) | 48 | Compare as mudanças de pose a cada um, dois ou três quadros. |
| [03 · Cotovelo A/B](./Laboratorios/03_Cotovelo_AB.blend?raw=true) | 72 | Desative `Volume_ensaio` no quadro 37 para comparar os pesos das duas malhas. |
| [04 · Pano e colisão](./Laboratorios/04_Pano_e_colisao.blend?raw=true) | 80 | Reproduza desde o quadro 1 para calcular o contato do tecido com a esfera e o piso. |
| [05 · Cotovelo com driver](./Laboratorios/05_Cotovelo_driver.blend?raw=true) | 72 | Observe como a rotação do antebraço controla a forma do cotovelo. |

Consulte o [guia original dos laboratórios](./Laboratorios/LEIA-ME.txt) para localizar as aulas correspondentes e repetir os experimentos.

