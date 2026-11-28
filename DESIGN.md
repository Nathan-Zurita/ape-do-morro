---
name: Apê do Morro
description: Um guia visual para conhecer a Praia do Morro e visitar o apartamento em Guarapari.
colors:
  sol: "#ffda9d"
  sol-hover: "#ffe8bf"
  oceano: "#082b39"
  lagoa: "#164455"
  foco: "#167080"
  argila: "#82503b"
  linho: "#f8f3e9"
  tinta: "#12313b"
  tinta-suave: "#4a5a5c"
  linha-clara: "#d1c8b9"
  marfim: "#f9f4e8"
  nevoa: "#d0e5e9"
  linha-escura: "#527685"
  painel-regiao: "#e0ebe9"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(4.55rem, 7vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.89
    letterSpacing: "-.032em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3.15rem, 6.1vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.99
    letterSpacing: "-.04em"
  title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(2.6rem, 4.65vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-.022em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  action:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: ".865rem"
    fontWeight: 800
    lineHeight: 1.3
rounded:
  visor: "11px"
  foto: "14px"
  cartao-abertura: "13px"
  abertura: "15px"
  painel: "16px"
  etiqueta: "20px"
  botao: "30px"
  circular: "50%"
spacing:
  margem-lateral: "clamp(18px, 4vw, 68px)"
  largura-maxima: "1440px"
  entre-fotos: "13px"
  entre-conteudo-regiao: "clamp(19px, 4vw, 64px)"
components:
  acao-principal:
    backgroundColor: "{colors.sol}"
    textColor: "{colors.oceano}"
    typography: "{typography.action}"
    rounded: "{rounded.botao}"
    padding: "10px 17px"
    height: "51px"
  acao-principal-hover:
    backgroundColor: "{colors.sol-hover}"
  acao-escura:
    backgroundColor: "{colors.oceano}"
    textColor: "{colors.marfim}"
    typography: "{typography.action}"
    rounded: "{rounded.botao}"
    padding: "10px 17px"
    height: "51px"
  acao-escura-hover:
    backgroundColor: "{colors.lagoa}"
  acao-contorno:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    typography: "{typography.action}"
    rounded: "{rounded.botao}"
    padding: "10px 17px"
    height: "51px"
  acao-contorno-escura:
    backgroundColor: "{colors.oceano}"
    textColor: "{colors.marfim}"
    typography: "{typography.action}"
    rounded: "{rounded.botao}"
    padding: "10px 17px"
    height: "51px"
  navegacao:
    backgroundColor: "{colors.linho}"
    textColor: "{colors.tinta}"
  cartao-abertura:
    backgroundColor: "{colors.linho}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.cartao-abertura}"
    padding: "7px"
    width: "min(100%, 260px)"
  alternancia-abertura-ativa:
    backgroundColor: "{colors.oceano}"
    textColor: "{colors.marfim}"
    rounded: "6px"
    height: "40px"
  aba-regiao-ativa:
    backgroundColor: "{colors.oceano}"
    textColor: "{colors.marfim}"
  painel-regiao:
    backgroundColor: "{colors.painel-regiao}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.foto}"
  ponto-passagem:
    backgroundColor: "{colors.sol}"
    textColor: "{colors.oceano}"
    rounded: "{rounded.circular}"
    size: "40px"
  seletor-comodo:
    backgroundColor: "{colors.oceano}"
    textColor: "{colors.nevoa}"
    padding: "8px"
  seletor-comodo-ativo:
    backgroundColor: "{colors.sol}"
    textColor: "{colors.oceano}"
  cartao-comodo:
    backgroundColor: "{colors.lagoa}"
    textColor: "{colors.marfim}"
    rounded: "{rounded.foto}"
  foto-galeria:
    rounded: "{rounded.foto}"
---

# Apê do Morro

## Overview

**Creative North Star: "Da orla para casa"**

Fotografias reais aproximam a paisagem da Praia do Morro e o interior do apartamento. A alternância entre praia e apê reaparece no ritmo da página, com planos linho para ler sobre a região e fundos azul-oceano para enquadrar a entrada e a visita.

Os títulos grandes alternam a construção firme da sem serifa com o traço fino da serifada. O dourado claro torna visíveis as ações e os pontos de passagem, inclusive sobre as fotografias.

**Key Characteristics**

- Fotos do litoral e do apartamento com enquadramentos próprios.
- Linho e azul-oceano delimitam as áreas de leitura e visita.
- Dourado claro nas ações prioritárias, nos pontos e na seleção do tour.

## Colors

### Primary

- **Sol** preenche as ações principais, os pontos de passagem, a seleção do cômodo e o painel de reserva. A variante mais clara indica resposta ao ponteiro.

### Secondary

- **Oceano** enquadra abertura, entrada, tour e vídeo. Também preenche a aba ativa da região, a alternância ativa da abertura e as ações escuras.
- **Lagoa** diferencia superfícies internas do tour e o estado de hover das ações escuras.

### Tertiary

- **Argila** dá cor aos itálicos sobre linho e à barra do carrossel.
- **Azul-petróleo** destaca o foco sobre superfícies claras e o símbolo da marca.

### Neutral

- **Linho, tinta e tinta suave** sustentam a leitura. **Marfim e névoa** separam títulos e informações secundárias sobre oceano.
- **Verde-água claro** identifica a área de descrição dos passeios. Linhas claras e escuras delimitam controles nos planos correspondentes.

**Regra de foco.** Use azul-petróleo sobre linho e dourado sobre oceano. No seletor de cômodos ativo, o contorno oceano fica por dentro da área dourada.

## Typography

Instrument Serif define o título da abertura, os nomes dos destinos e o título do painel de entrada. O itálico da mesma família enfatiza um trecho do título de seção. Bricolage Grotesque em peso 800 ancora a marca, os títulos de seção e os nomes dos cômodos. Manrope sustenta descrições, legendas e controles em tamanhos menores.

## Layout

O conteúdo usa largura máxima de 1.440 px e margens fluidas. A foto de abertura ocupa a largura da página, com texto à esquerda e cartão do apê à direita. Os painéis de passeio e de entrada colocam fotografia e texto lado a lado. O tour usa uma coluna principal para a foto e outra para os controles. A foto principal da galeria ocupa duas linhas.

Até 910 px, mudam a proporção do visor e a largura dos cartões do carrossel. Até 680 px, a foto da abertura vem antes do texto e do cartão e os painéis passam a uma coluna. As três abas da região continuam na mesma linha com miniaturas sobre os nomes. O visor do tour vem antes dos controles, o carrossel deixa parte do próximo cartão visível e a primeira foto da galeria ocupa toda a linha. Até 360 px, a navegação, as miniaturas do tour e os rótulos ficam mais compactos.

## Elevation & Depth

O degradê escuro da abertura protege o título e a legenda. Nos cartões de cômodos, o degradê se concentra sob o nome. O cartão da abertura usa uma sombra difusa, e os pontos de passagem usam uma sombra curta para destacar seus limites sobre as fotos.

**Regra de leitura sobre foto.** Concentre o degradê onde há texto e preserve o restante do enquadramento.

## Shapes

Fotos e painéis usam cantos arredondados discretos. A moldura das abas se encaixa no painel de passeio. Botões textuais têm formato de cápsula. Controles de ícone, ampliação e passagem são circulares. No tour, a miniatura selecionada recebe contorno dourado.

## Components

- **Abertura.** No celular, os botões do apê e da prévia ficam lado a lado, com o Airbnb em destaque na linha seguinte. Em telas maiores, o cartão mostra a sala, leva ao tour e alterna a foto de fundo entre a vista aérea e a entrada do apartamento. GSAP anima a entrada do texto e ScrollTrigger aplica paralaxe na foto a partir de 780 px para quem permite movimento.
- **Guia da região.** Abas alternam Praia do Morro, Morro da Pescaria e Morro do Cruzeiro. Setas, Home e End mudam a seleção pelo teclado. Abaixo das abas, os mesmos cartões apresentam outros lugares com foto, localidade e link para o mapa. Os cartões ficam em uma coluna no celular e duas em telas maiores. As atribuições das fotos são mantidas em `public/creditos-fotograficos.txt`. A Praia do Morro tem vídeo em um diálogo que devolve o foco ao acionador ao fechar.
- **Entrada e carrossel.** O ponto sobre a bancada seleciona a cozinha e leva ao tour. O Embla apresenta quatro cartões navegáveis por gesto ou setas e uma barra de posição. Os cartões continuam acessíveis por rolagem horizontal se o carrossel estiver indisponível.
- **Tour.** Seletor, pontos, miniaturas, setas e gestos permitem explorar sala, cozinha, quarto e banheiro.
- **Galeria.** PhotoSwipe abre a foto selecionada com legenda, setas e zoom. Ao fechar, o foco volta ao acionador. O link abre a imagem diretamente se a ampliação estiver indisponível.
- **Movimento reduzido.** Abertura, paralaxe, troca de fotos, pulsação do ponto de entrada e aproximação dos cartões perdem a animação. A rolagem por âncora e os controles do carrossel passam a movimentar imediatamente. No PhotoSwipe, a ida e a volta da ampliação ficam instantâneas.
- **Localização e reserva.** O mapa permite arrastar, aproximar e reenquadrar o trajeto entre o apartamento e o calçadão. A distância é aproximada e calculada a partir do caminho desenhado sobre a malha do OpenStreetMap. Os links do Google Maps abrem o trajeto a pé ou o endereço do imóvel. O painel de reserva reúne o link do Airbnb e uma foto do quarto.

## Do's and Don'ts

- **Do** use as fotos do apartamento para os cômodos e as fotos creditadas para apresentar o litoral.
- **Do** preserve o foco visível sobre superfícies claras, escuras e fotográficas.
- **Do** mantenha as ações de mídia, mapa e tour acessíveis quando a preferência por movimento reduzido estiver ativa.
