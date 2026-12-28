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
//  url: link da pagina original do projeto (itch, Steam, Play, YouTube).
//  Nao esqueca a virgula depois de cada bloco } ,
// ============================================================
var PROJECTS=[
  {
    t: "ARIDA 2: Rise of the Brave",
    img: "assets/arida-2-rise-of-the-brave.jpg",
    cats: ["qa","3d"],
    tags: [["QA","qa"],["3D",""],["Aoca Game Lab",""]],
    pt: "Na Aoca Game Lab (ago/2024–mar/2026): QA e modelagem 3D — props de ambiente, LODs manuais e integração na Unity — no segundo capítulo da série ARIDA, aventura no sertão baiano (Steam).",
    en: "At Aoca Game Lab (Aug 2024–Mar 2026): QA and 3D modeling — environment props, hand-made LODs and Unity integration — on the second chapter of the ARIDA series, an adventure in the Bahia backlands (Steam).",
    url: "https://store.steampowered.com/app/1212030/ARIDA_2_Rise_of_the_Brave/"
  },
  {
    t: "2 de Julho: Levante Invisíveis",
    img: "assets/2-de-julho-levante-invisiveis.jpg",
    cats: ["qa","3d"],
    tags: [["QA","qa"],["3D",""],["Aoca Game Lab",""]],
    pt: "Na Aoca Game Lab (ago/2024–mar/2026): QA e 3D, incluindo LODs manuais, num jogo Android sobre a independência da Bahia e suas heroínas invisibilizadas.",
    en: "At Aoca Game Lab (Aug 2024–Mar 2026): QA and 3D, including manual LODs, on an Android game about Bahia's independence and its overlooked heroines.",
    url: "https://play.google.com/store/apps/details?id=com.ComunidadesVirtuais.LevanteInvisiveis"
  },
  {
    t: "Ailu: The Temple of Circi (TCC)",
    img: "assets/ailu-the-temple-of-circi-tcc.jpg",
    cats: ["own","3d"],
    tags: [["3D",""],["TCC","art"],["Programming","code"],["Shaders","code"]],
    pt: "Assets 3D de cenário e níveis de LOD para um jogo de fantasia estilizado, feitos para um projeto de TCC sobre a importância de LODs (level of detail) criados manualmente. Criei um shader que usa vertex paint para blend de texturas, o que torna impossível a geração automática de LODs. Também criei os assets de cenário (exceto o terreno) a partir de concept arts.",
    en: "3D environment assets and LOD levels for a stylized fantasy game, made for a capstone project on the importance of manually created LODs (level of detail). I created a shader that uses vertex paint for texture blending, which makes automatic LOD generation impossible. I also created the environment assets (except the terrain) based on concept art.",
    url: "https://youtube.com/playlist?list=PLbGbdSXXwBIc"
  },
  {
    t: "De Volta pra Casa",
    img: "assets/de-volta-pra-casa.jpg",
    cats: ["own","3d"],
    tags: [["Game Jam","art"],["3D Modeling",""],["Art 2D","art"]],
    pt: "RPG relaxante feito em 48h para a GameJam+ 2023: Ash volta à Ilha de Itai e tenta resgatar a magia da cidade. Meu papel: 3D, texturização e apoio à programação.",
    en: "Relaxing RPG made in 48 hours for GameJam+ 2023: Ash returns to the Island of Itai to bring back the town's magic. My role: 3D, texturing and programming support.",
    url: "https://ilsdias.itch.io/volta-pra-casa"
  },
  {
    t: "Elementum: The Card Duels",
    img: "assets/elementum-the-card-duels.jpg",
    cats: ["own","3d"],
    tags: [["3D Modeling",""],["Art 2D","art"],["Shaders","code"]],
    pt: "Fui responsável por modelar a carta 3D, ajustar UVs e texturizar todos os assets, criar os shaders de dissolve de todos os elementos e implementar tudo na Unity. Também fiz as artes dos personagens, telas de tutorial, cursor customizado, arte e vídeo do easter egg, e ajudei a equipe na gestão e no processo na Unity.",
    en: "I was responsible for modeling the 3D card, adjusting UVs and texturing all the assets, creating the dissolve shaders for all elements and implementing them in Unity. I also made the character game art, tutorial screens, custom cursor, easter egg art and video, and helped the team with management and the Unity process.",
    url: "https://costards2.itch.io/elementum-the-card-duels"
  },
  {
    t: "Noites Brancas",
    img: "assets/noites-brancas.jpg",
    cats: ["own","3d"],
    tags: [["Game Jam","art"],["3D",""],["Shaders","code"]],
    pt: "Plataforma com elementos roguelike feito para a GameJam+ 2026: ascenda as Torres Mundiais como portador da relíquia de lótus, sob o olhar de um outro. Meu papel: arte 3D e shaders.",
    en: "Platformer with roguelike elements made for GameJam+ 2026: ascend the World Towers as the bearer of the lotus relic, under another's gaze. My role: 3D art and shaders.",
    url: "https://theuzfz.itch.io/noites-brancas"
  },
  {
    t: "ARIDA: Backland's Awakening",
    img: "assets/arida-backland-s-awakening.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Aoca Game Lab",""]],
    pt: "QA tester na Aoca Game Lab (ago/2024–mar/2026), na Definitive Edition do ARIDA original (Steam).",
    en: "QA tester at Aoca Game Lab (Aug 2024–Mar 2026) on the Definitive Edition of the original ARIDA (Steam).",
    url: "https://store.steampowered.com/app/907760/ARIDA_Backlands_Awakening/"
  },
  {
    t: "Ghost Hunter",
    img: "assets/ghost-hunter.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.GhostHunter"
  },
  {
    t: "Dunk Guys",
    img: "assets/dunk-guys.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.DunkGuys"
  },
  {
    t: "Magic Combat Legacy",
    img: "assets/magic-combat-legacy.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.MagicCombatLegacy"
  },
  {
    t: "Motopet",
    img: "assets/motopet.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.MotoPet"
  },
  {
    t: "Bubble Tea",
    img: "assets/bubble-tea.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.BubbleTea"
  },
  {
    t: "Ramen Chef",
    img: "assets/ramen-chef.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.RamenChef"
  },
  {
    t: "Coffe Clicker",
    img: "assets/coffe-clicker.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.CoffeeClicker"
  },
  {
    t: "Cliff King",
    img: "assets/cliff-king.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.CliffKing"
  },
  {
    t: "Dungeon Merge 3D",
    img: "assets/dungeon-merge-3d.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.DungeonMerge3D"
  },
  {
    t: "Gun Race: Battle Royal",
    img: "assets/gun-race-battle-royal.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EpraGames.GunRace"
  },
  {
    t: "The Mole",
    img: "assets/the-mole.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.TheMole"
  },
  {
    t: "Plushie Hole",
    img: "assets/plushie-hole.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.PlushieHole"
  },
  {
    t: "My mini drill",
    img: "assets/my-mini-drill.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.MyMiniDrill"
  },
  {
    t: "Eco Friend Tycoon",
    img: "assets/eco-friend-tycoon.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.EcoFriendTycoon"
  },
  {
    t: "Mecha Champs Arena",
    img: "assets/mecha-champs-arena.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.MechaChampsArena"
  },
  {
    t: "Room Match 3D",
    img: "assets/room-match-3d.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.RoomMatch3D"
  },
  {
    t: "Junker Mayhem",
    img: "assets/junker-mayhem.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.JunkerMayhem"
  },
  {
    t: "Dinner Rush",
    img: "assets/dinner-rush.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.DinnerRush"
  },
  {
    t: "Blast Mining",
    img: "assets/blast-mining.jpg",
    cats: ["qa"],
    tags: [["QA","qa"],["Mobile",""],["EPRA Games",""]],
    pt: "QA mobile (Android) na EPRA Games: testes manuais, de regressão e funcionalidade, casos de teste e bug reports — com atenção a aparelhos mais fracos.",
    en: "Mobile QA (Android) at EPRA Games: manual, regression and functional testing, test cases and bug reports — with care for lower-end devices.",
    url: "https://play.google.com/store/apps/details?id=com.EPRAGames.ExplosionArena"
  },
  {
    t: "Ailuridae",
    img: "assets/ailuridae.jpg",
    cats: ["own"],
    tags: [["Art 2D","art"],["Lead",""],["UI/UX Design","art"]],
    pt: "Plataforma de aventura desafiador, com combate: o panda vermelho Ailu enfrenta a Casta Fifth. Feito na UNEB (2023.2) em 2 meses — meu papel: produção, arte de cenário e implementação.",
    en: "Challenging action-platformer: Ailu the red panda takes on the Casta Fifth. Made at UNEB (2023.2) in 2 months — my role: production, environment art and implementation.",
    url: "https://costards2.itch.io/ailuridae"
  },
  {
    t: "CrossTime Rush",
    img: "assets/crosstime-rush.jpg",
    cats: ["own","3d"],
    tags: [["3D Modeling",""],["VFX","code"],["Lead",""],["Game Design","art"]],
    pt: "Protótipo 3D contra o tempo, feito em ~3 semanas para Prototipagem I (UNEB). Meu papel: 3D, blocagem, VFX e pós-processamento.",
    en: "3D prototype against the clock, made in ~3 weeks for Prototyping I (UNEB). My role: 3D, blockout, VFX and post-processing.",
    url: "https://ilsdias.itch.io/crosstimerush"
  },
  {
    t: "Beatween DG",
    img: "assets/beatween-dg.jpg",
    cats: ["own"],
    tags: [["Programming","code"],["Art 2D","art"]],
    pt: "Jogo de ritmo de uma tecla só (espaço), cheio de referências e nostalgia, feito em ~3 semanas para Prototipagem (UNEB). Meu papel: programação e arte de cenário.",
    en: "One-key (spacebar) rhythm game full of references and nostalgia, made in ~3 weeks for Prototyping (UNEB). My role: programming and environment art.",
    url: "https://ilsdias.itch.io/beatween-dg"
  },
  {
    t: "Sensorial Training",
    img: "assets/sensorial-training.jpg",
    cats: ["own"],
    tags: [["Programming","code"],["Unity","code"]],
    pt: "Protótipo educativo em primeira pessoa: treinamento em sensoriamento remoto para localizar áreas degradadas via satélite e resolver o problema. Feito em menos de 1 semana na Unity (projeto Pibex) — meu papel: desenvolvimento Unity.",
    en: "First-person educational prototype: remote-sensing training to spot degraded areas by satellite and fix the problem. Built in under a week in Unity (Pibex project) — my role: Unity development.",
    url: "https://ilsdias.itch.io/projetosensorial"
  },
  {
    t: "Projeto Delta",
    img: "assets/projeto-delta.jpg",
    cats: ["own","3d"],
    tags: [["3D",""],["Programming","code"],["Art 2D","art"],["Game Design","art"],["UI/UX","art"],["Lead",""]],
    pt: "Escape game em primeira pessoa (protótipo cancelado): encontre os números da senha e escape antes que o tempo acabe. Projeto de faculdade programado em 7 dias — meu papel: programação e arte 3D/2D.",
    en: "First-person escape game (cancelled prototype): find the password numbers and escape before time runs out. College project programmed in 7 days — my role: programming and 3D/2D art.",
    url: "https://ilsdias.itch.io/projetodelta"
  },
  {
    t: "Timampanon",
    img: "assets/timampanon.jpg",
    cats: ["own"],
    tags: [["Art 2D","art"],["Programming","code"],["Lead",""],["Game Design","art"]],
    pt: "Tower defense de sobrevivência indígena — indígenas contra portugueses em 1500 (protótipo cancelado). Feito no IFBA em 7–14 dias, em Godot/GDScript — meu papel: arte de cenário e programação.",
    en: "Indigenous-survival tower defense — Indigenous peoples vs. the Portuguese in 1500 (cancelled prototype). Made at IFBA in 7–14 days with Godot/GDScript — my role: environment art and programming.",
    url: "https://ilsdias.itch.io/timampanon"
  },
];
