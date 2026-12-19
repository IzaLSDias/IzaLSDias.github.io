// ============================================================
//  PROJETOS DO PORTFOLIO — edite este arquivo para mexer nos jogos
// ============================================================
//  Para ADICIONAR um jogo: copie um bloco { ... } inteiro, cole
//  na posicao desejada, troque titulo/descricoes/tags e coloque
//  a capa na pasta assets/ (img: "assets/nome-da-capa.jpg").
//  cats: categorias do filtro — "qa" (QA Tester), "own" (Own games), "3d" (3D).
//  tags: pares ["Texto da tag", "estilo"] — estilo pode ser "" (padrao),
//        "qa", "art" ou "code".
//  pt/en: descricao em portugues e ingles.
//  Nao esqueca a virgula depois de cada bloco } ,
// ============================================================
var PROJECTS=[
  {
    t: "ARIDA 2: Rise of the Brave",
    img: "assets/arida-2-rise-of-the-brave.jpg",
    cats: ["qa","3d"],
    tags: [["QA","qa"],["3D",""],["Aoca Game Lab",""]],
    pt: "Na Aoca Game Lab (ago/2024–mar/2026): QA e modelagem 3D — props de ambiente, LODs manuais e integração na Unity — no segundo capítulo da série ARIDA, aventura no sertão baiano (Steam).",
    en: "At Aoca Game Lab (Aug 2024–Mar 2026): QA and 3D modeling — environment props, hand-made LODs and Unity integration — on the second chapter of the ARIDA series, an adventure in the Bahia backlands (Steam)."
  },
  {
    t: "2 de Julho: Levante Invisíveis",
    img: "assets/2-de-julho-levante-invisiveis.jpg",
    cats: ["qa","3d"],
    tags: [["QA","qa"],["3D",""],["Aoca Game Lab",""]],
    pt: "Na Aoca Game Lab (ago/2024–mar/2026): QA e 3D num jogo Android sobre a independência da Bahia e suas heroínas invisibilizadas.",
    en: "At Aoca Game Lab (Aug 2024–Mar 2026): QA and 3D on an Android game about Bahia's independence and its overlooked heroines."
  },
  {
    t: "Ailu: The Temple of Circi (TCC)",
    img: "assets/ailu-the-temple-of-circi-tcc.jpg",
    cats: ["own","3d"],
    tags: [["3D",""],["TCC","art"]],
    pt: "Projeto de TCC no universo de Ailuridae (Tales of Ailu): Ailu, o panda vermelho que enfrenta a Casta Fifth, no Templo de Circi. Meu papel: modelagem 3D.",
    en: "Final-degree (TCC) project in the Ailuridae (Tales of Ailu) universe: Ailu, the red panda who takes on the Casta Fifth, at the Temple of Circi. My role: 3D modeling."
  },
  {
    t: "De Volta pra Casa",
    img: "assets/de-volta-pra-casa.jpg",
    cats: ["own","3d"],
    tags: [["Game Jam","art"],["3D Modeling",""],["Art 2D","art"]],
    pt: "RPG relaxante feito em 48h para a GameJam+ 2023: Ash volta à Ilha de Itai e tenta resgatar a magia da cidade. Meu papel: 3D, texturização e apoio à programação.",
    en: "Relaxing RPG made in 48 hours for GameJam+ 2023: Ash returns to the Island of Itai to bring back the town's magic. My role: 3D, texturing and programming support."
  },
  {
    t: "Elementum: The Card Duels",
    img: "assets/elementum-the-card-duels.jpg",
    cats: ["own","3d"],
    tags: [["3D Modeling",""],["Art 2D","art"],["Shaders","code"]],
    pt: "Protótipo de jogo de cartas e estratégia numa taverna de mundo fantástico: vença o torneio e ganhe um ano de cerveja grátis. Meu papel: modelagem 3D, arte 2D e shaders.",
    en: "Prototype card and strategy game set in a fantasy-world tavern: win the tournament and earn a year of free beer. My role: 3D modeling, 2D art and shaders."
  },
  {
    t: "Noites Brancas",
    img: "assets/noites-brancas.jpg",
    cats: ["own","3d"],
    tags: [["Game Jam","art"],["3D",""],["Shaders","code"]],
    pt: "Plataforma com elementos roguelike feito para a GameJam+ 2026: ascenda as Torres Mundiais como portador da relíquia de lótus, sob o olhar de um outro. Meu papel: arte 3D e shaders.",
    en: "Platformer with roguelike elements made for GameJam+ 2026: ascend the World Towers as the bearer of the lotus relic, under another's gaze. My role: 3D art and shaders."
  },
  {
    t: "ARIDA: Backland's Awakening",
    img: "assets/arida-backland-s-awakening.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Aoca Game Lab",""]],
    pt: "QA tester na Aoca Game Lab (ago/2024–mar/2026), na Definitive Edition do ARIDA original (Steam).",
    en: "QA tester at Aoca Game Lab (Aug 2024–Mar 2026) on the Definitive Edition of the original ARIDA (Steam)."
  },
  {
    t: "Ghost Hunter",
    img: "assets/ghost-hunter.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Dunk Guys",
    img: "assets/dunk-guys.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Magic Combat Legacy",
    img: "assets/magic-combat-legacy.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Motopet",
    img: "assets/motopet.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Bubble Tea",
    img: "assets/bubble-tea.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Ramen Chef",
    img: "assets/ramen-chef.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Coffe Clicker",
    img: "assets/coffe-clicker.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Cliff King",
    img: "assets/cliff-king.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Dungeon Merge 3D",
    img: "assets/dungeon-merge-3d.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Gun Race: Battle Royal",
    img: "assets/gun-race-battle-royal.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "The Mole",
    img: "assets/the-mole.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Plushie Hole",
    img: "assets/plushie-hole.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "My mini drill",
    img: "assets/my-mini-drill.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Eco Friend Tycoon",
    img: "assets/eco-friend-tycoon.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Mecha Champs Arena",
    img: "assets/mecha-champs-arena.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Room Match 3D",
    img: "assets/room-match-3d.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Junker Mayhem",
    img: "assets/junker-mayhem.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Dinner Rush",
    img: "assets/dinner-rush.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Blast Mining",
    img: "assets/blast-mining.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices."
  },
  {
    t: "Ailuridae",
    img: "assets/ailuridae.jpg",
    cats: ["own"],
    tags: [["Art 2D","art"],["Lead",""],["UI/UX Design","art"]],
    pt: "Plataforma de aventura desafiador, com combate: o panda vermelho Ailu enfrenta a Casta Fifth. Feito na UNEB (2023.2) em 2 meses — meu papel: produção, arte de cenário e implementação.",
    en: "Challenging action-platformer: Ailu the red panda takes on the Casta Fifth. Made at UNEB (2023.2) in 2 months — my role: production, environment art and implementation."
  },
  {
    t: "CrossTime Rush",
    img: "assets/crosstime-rush.jpg",
    cats: ["own","3d"],
    tags: [["3D Modeling",""],["VFX","code"],["Lead",""],["Game Design","art"]],
    pt: "Protótipo 3D contra o tempo, feito em ~3 semanas para Prototipagem I (UNEB). Meu papel: 3D, blocagem, VFX e pós-processamento.",
    en: "3D prototype against the clock, made in ~3 weeks for Prototyping I (UNEB). My role: 3D, blockout, VFX and post-processing."
  },
  {
    t: "Beatween DG",
    img: "assets/beatween-dg.jpg",
    cats: ["own"],
    tags: [["Programming","code"],["Art 2D","art"]],
    pt: "Jogo de ritmo de uma tecla só (espaço), cheio de referências e nostalgia, feito em ~3 semanas para Prototipagem (UNEB). Meu papel: programação e arte de cenário.",
    en: "One-key (spacebar) rhythm game full of references and nostalgia, made in ~3 weeks for Prototyping (UNEB). My role: programming and environment art."
  },
  {
    t: "Sensorial Training",
    img: "assets/sensorial-training.jpg",
    cats: ["own"],
    tags: [["Programming","code"],["Unity","code"]],
    pt: "Protótipo educativo em primeira pessoa: treinamento em sensoriamento remoto para localizar áreas degradadas via satélite e resolver o problema. Feito em menos de 1 semana na Unity (projeto Pibex) — meu papel: desenvolvimento Unity.",
    en: "First-person educational prototype: remote-sensing training to spot degraded areas by satellite and fix the problem. Built in under a week in Unity (Pibex project) — my role: Unity development."
  },
  {
    t: "Projeto Delta",
    img: "assets/projeto-delta.jpg",
    cats: ["own","3d"],
    tags: [["3D",""],["Programming","code"],["Art 2D","art"],["Game Design","art"],["UI/UX","art"],["Lead",""]],
    pt: "Escape game em primeira pessoa (protótipo cancelado): encontre os números da senha e escape antes que o tempo acabe. Projeto de faculdade programado em 7 dias — meu papel: programação e arte 3D/2D.",
    en: "First-person escape game (cancelled prototype): find the password numbers and escape before time runs out. College project programmed in 7 days — my role: programming and 3D/2D art."
  },
  {
    t: "Timampanon",
    img: "assets/timampanon.jpg",
    cats: ["own"],
    tags: [["Art 2D","art"],["Programming","code"],["Lead",""],["Game Design","art"]],
    pt: "Tower defense de sobrevivência indígena — indígenas contra portugueses em 1500 (protótipo cancelado). Feito no IFBA em 7–14 dias, em Godot/GDScript — meu papel: arte de cenário e programação.",
    en: "Indigenous-survival tower defense — Indigenous peoples vs. the Portuguese in 1500 (cancelled prototype). Made at IFBA in 7–14 days with Godot/GDScript — my role: environment art and programming."
  },
];
