/* =========================================================
   oRenanDnv — Portfólio
   Idioma (PT / EN / ES), menu mobile e animações de entrada.
   ========================================================= */

(function () {
  "use strict";

  /* marcas escritas no texto: Hypixel e Grand Chase recebem estilo próprio */
  var BRAND_RE = /(Hypixel|Grand ?Chase)/i;

  var DICT = {
    pt: {
      "meta.title": "oRenanDnv — Portfólio | Servidores, comunidades e desenvolvimento",
      "meta.desc": "Portfólio de oRenanDnv: operação de servidor de Grand Chase com 70+ jogadores, builder no Hypixel, mods de DayZ no Steam Workshop e desenvolvimento em Java, Luau e Python.",

      "a11y.skip": "Ir para o conteúdo",
      "a11y.lang": "Idioma / Language",
      "a11y.menu": "Abrir menu",
      "a11y.nav": "Navegação principal",
      "a11y.links": "Links",

      "nav.about": "Sobre",
      "nav.exp": "Experiência",
      "nav.projects": "Projetos",
      "nav.contact": "Contato",

      "hero.kicker": "Portfólio · 2026",
      "hero.loc": "Rio de Janeiro · Brasil",
      "hero.role": "Servidores · Comunidades · Mods",
      "hero.lead": "Opero comunidades de jogos desde os servidores privados de Grand Chase — mais de 70 jogadores simultâneos —, fui builder na equipe de construção do Hypixel, publico mods de DayZ no Steam Workshop e escrevo em Java, Luau e Python para construir as ferramentas que faltam.",
      "hero.cta1": "Ver projetos",
      "hero.cta2": "Entrar em contato",

      "stat1.l": "Jogadores simultâneos",
      "stat1.s": "Servidor privado",
      "stat2.l": "Mods publicados",
      "stat2.s": "Steam Workshop · DayZ",
      "stat3.l": "Linguagens",
      "stat3.s": "Java · Luau · Python",
      "stat4.l": "Builder",
      "stat4.s": "Minecraft · build team",

      "about.kicker": "Sobre mim",
      "about.title": "Do servidor privado ao app corporativo",
      "about.lead": "Opero, construo e publico. O fio que liga tudo é o mesmo: manter algo funcionando com gente de verdade usando todos os dias.",
      "about.p1": "Comecei na operação de servidores de jogos: configurar, manter no ar, mediar conflitos e cuidar da economia de um mundo que só funciona quando a comunidade confia em quem administra. Sustentar mais de 70 jogadores simultâneos foi o projeto que me ensinou a operar de verdade. Depois entrei pela construção: mapas de minigame, lobbies e detalhes que milhões de jogadores atravessam sem pensar.",
      "about.p2": "Levei a mesma disciplina para o modding e para o desenvolvimento. Hoje publico conteúdo no Steam Workshop — ChernaZ e Eternity —, escrevo em Java, Luau e Python e construo produtos digitais completos, do modelo de dados à interface, como o Companion.",
      "about.side.title": "O que eu faço",
      "about.s1.t": "Operação de servidores",
      "about.s1.d": "Estabilidade, economia, eventos e picos de acesso.",
      "about.s2.t": "Construção e level design",
      "about.s2.d": "Mapas, lobbies e cenários jogáveis com revisão e teste.",
      "about.s3.t": "Modding e conteúdo",
      "about.s3.d": "DayZ: sistemas, roupas, bases e publicação no Workshop.",
      "about.s4.t": "Produto e aplicativos",
      "about.s4.d": "Android, uso offline e relatórios operacionais.",

      "fact.age.k": "Idade",
      "fact.age.u": "anos",
      "fact.loc.k": "Nascido em",
      "fact.loc.v": "Rio de Janeiro · Brasil",
      "fact.lang.k": "Linguagens",
      "fact.focus.k": "Experiência em",
      "fact.focus.v": "Servidores, comunidade, produto e SQL",

      "langs.title": "Linguagens que eu entendo",
      "langs.lead": "Onde cada uma entra no que eu faço.",
      "langs.java": "Lógica, ferramentas internas e leitura de código de servidor — a base para entender o que roda por baixo de um jogo.",
      "langs.luau": "Scripts para Roblox: sistemas de jogo, interfaces e protótipos que dá para testar com jogadores na mesma sessão.",
      "langs.py": "Automação, scripts de build, geração de relatórios, PDFs e planilhas — o que precisa rodar sozinho todos os dias.",
      "langs.sql": "Modelagem de tabelas, consultas e relatórios: manter os dados de um app ou de uma operação consistentes e fáceis de consultar.",

      "gc.online": "70+ jogadores no pico · servidor privado",
      "gc.kicker": "SERVIDOR PRIVADO · 70+ JOGADORES",
      "gc.title": "A comunidade que me ensinou a operar",
      "gc.desc": "Servidor privado mantido de ponta a ponta: estabilidade, economia interna, calendário de eventos e moderação. O pico acima de 70 jogadores simultâneos veio de progressão justa, evento toda semana e suporte respondido no mesmo dia.",
      "gc.l1": "Estabilidade em pico de acesso",
      "gc.l2": "Economia e progressão balanceadas",
      "gc.l3": "Eventos semanais e calendário",
      "gc.l4": "Staff, regras e mediação",
      "gc.cta": "Falar sobre operação de servidor",

      "hyp.lead": "Mapas, lobbies e ilhas construídos com processo, revisão e teste.",
      "hyp.badge": "Builder · equipe de construção",
      "hyp.h": "Construir para milhões de jogadores",
      "hyp.p1": "Fui builder na equipe de construção, cuidando de assets do servidor: mapas de minigame, lobbies e reskins sazonais, ilhas de SkyBlock e os detalhes de armor stand que aparecem pelo network. Cada entrega passa por planejamento, blockout, detalhamento, revisão de um manager e teste com staff e conselho de jogadores antes de entrar no ar.",
      "hyp.p2": "O desafio é construir em uma versão antiga do jogo, com paleta de blocos reduzida, e ainda assim entregar algo memorável — e jogável. Mapa bonito que não funciona em partida volta para a prancheta.",
      "hyp.s1": "Planejamento e esboço no papel",
      "hyp.s2": "Blockout: layout jogável primeiro",
      "hyp.s3": "Detalhamento e identidade visual",
      "hyp.s4": "Revisão com o manager",
      "hyp.s5": "Teste com staff e jogadores",
      "hyp.tag1": "Mapas de minigame",
      "hyp.tag2": "Lobbies e reskins",
      "hyp.tag3": "Level design",
      "hyp.cap1": "Lobby · leitura à distância e ponto focal",
      "hyp.cap2": "Mapa · simetria e rotas",
      "hyp.cap3": "Obra · blockout e detalhe",
      "hyp.note": "Imagens ilustrativas em estilo Minecraft, usadas como referência das tipologias de build — não são capturas do servidor.",

      "skills.title": "Habilidades",
      "sk1.t": "Servidores de jogos",
      "sk1.d": "Instalação, configuração, economia, eventos e estabilidade em picos de acesso.",
      "sk2.t": "Modding DayZ",
      "sk2.d": "Enforce Script, assets, roupas e estruturas; publicação, changelog e suporte no Workshop.",
      "sk3.t": "Gestão de comunidade",
      "sk3.d": "Staff, regras, mediação de conflitos e atendimento em comunidade internacional.",
      "sk4.t": "Aplicativos",
      "sk4.d": "Android nativo, uso offline, geração de PDF e Excel e sincronização de dados.",
      "sk5.t": "Construção e level design",
      "sk5.d": "Leitura de mapa, fluxo de jogador, paleta de blocos e revisão de build.",
      "sk6.t": "Publicação e suporte",
      "sk6.d": "Versionamento, changelogs, canais de suporte e relacionamento com jogadores.",

      "exp.kicker": "Trajetória",
      "exp.title": "Experiência",
      "exp.lead": "Quatro frentes que se completam: operar, construir, publicar e desenvolver.",
      "exp.1.title": "70+ jogadores ao mesmo tempo",
      "exp.1.desc": "Operação de um servidor privado: estabilidade, economia, eventos e moderação. O pico acima de 70 jogadores simultâneos veio de progressão justa, evento toda semana e suporte no mesmo dia.",
      "exp.2.title": "Builder na equipe de construção",
      "exp.2.desc": "Mapas de minigame, lobbies e reskins, ilhas de SkyBlock e detalhes de armor stand para um dos maiores servidores de Minecraft do mundo — com blockout, revisão de manager e teste com staff e jogadores.",
      "exp.3.title": "ChernaZ: um servidor inteiro em mods",
      "exp.3.desc": "Core de 409 MB com 54 atualizações publicadas, bases de 261 MB e roupas de clã. O conjunto sustenta a operação do servidor ChernaZ e reúne 92 assinantes no Workshop.",
      "exp.3.cta": "Ver no Workshop",
      "exp.4.title": "Companion",
      "exp.4.desc": "Plataforma SaaS multiempresa de gestão operacional, com aplicativo Android e painel web para jornadas, escalas, tarefas, demandas, metas, indicadores e relatórios — com identidade visual própria por organização.",
      "exp.4.cta": "Ver o projeto",

      "proj.kicker": "Projetos",
      "proj.title": "O que eu construí",
      "proj.lead": "Um servidor com 70+ jogadores, builds em uma grande rede, seis mods de DayZ e uma plataforma SaaS multiempresa.",

      "fp.badge": "Projeto em destaque",
      "fp.title": "Companion",
      "fp.sub": "Plataforma SaaS de gestão operacional, com aplicativo Android e painel web",
      "fp.desc": "Plataforma SaaS de gestão operacional empresarial, com aplicativo Android e painel web. Permite organizar jornadas, escalas, tarefas, demandas, metas, indicadores e relatórios em um ambiente multiempresa, com identidade visual personalizável para cada organização.",
      "fp.f1.t": "Aplicativo Android",
      "fp.f1.d": "Jornada, escala e tarefas na mão do time, com funcionamento offline.",
      "fp.f2.t": "Painel web",
      "fp.f2.d": "Gestão pelo computador, com a mesma base de dados do aplicativo.",
      "fp.f3.t": "Arquitetura multiempresa",
      "fp.f3.d": "Empresas, filiais e setores com dados isolados.",
      "fp.f4.t": "Personalização white label",
      "fp.f4.d": "Cores, tipografia, logotipo e modo claro ou escuro por empresa.",
      "fp.f5.t": "Pessoas e estrutura",
      "fp.f5.d": "Funcionários, setores, filiais e permissões.",
      "fp.f6.t": "Jornadas, escalas e tarefas",
      "fp.f6.d": "Rotinas operacionais organizadas e acompanhadas.",
      "fp.f7.t": "Relatórios e indicadores",
      "fp.f7.d": "Visão de presença, entregas e pendências por período.",
      "fp.f8.t": "Offline com sincronização",
      "fp.f8.d": "Operações ficam na fila local e sobem na reconexão.",
      "fp.tag1": "Android",
      "fp.tag2": "Painel web",
      "fp.tag3": "Multiempresa",
      "fp.tag4": "White label",
      "fp.tag5": "Offline",
      "fp.note": "Produto próprio, em evolução contínua.",
      "fp.cta": "Conhecer o Companion",

      "dz.title": "DayZ · Steam Workshop",
      "dz.lead": "Seis publicações, resumidas no painel.",
      "dz.win": "dayz_workshop // 6 publicações",
      "dz.win.meta": "92 assinantes",
      "dz.note": "Core com 54 changelogs publicados, bases e roupas integradas ao servidor ChernaZ; os pacotes Eternity cobrem Chernarus, Livonia e Deadfall.",
      "dz.1.desc": "Base do servidor ChernaZ: economia, classes e sistemas internos, com 54 atualizações publicadas.",
      "dz.2.kind": "BASES",
      "dz.2.desc": "Estruturas construídas à mão para ocupar o mapa sem quebrar o clima de sobrevivência.",
      "dz.3.kind": "ROUPAS",
      "dz.3.desc": "Identidade de clã em roupas e itens integrados ao core, liberados por permissão.",
      "dz.cta": "Abrir no Workshop",
      "dz.extra.title": "Eternity — Chernarus, Livonia e Deadfall",
      "dz.extra.desc": "Pacotes de compatibilidade que fazem os três mapas do projeto Eternity funcionarem em conjunto.",
      "dz.extra.cta": "Ver os 6 mods",

      "com.title": "Comunidades",
      "com.lead": "Onde a operação acontece de verdade: gente online, regra clara e suporte no mesmo dia.",
      "com.1.role": "Servidor privado",
      "com.1.desc": "Operação completa: estabilidade, economia, eventos e moderação. Mais de 70 jogadores simultâneos no pico.",
      "com.2.tag": "Staff",
      "com.2.role": "Administração · Minecraft",
      "com.2.desc": "Suporte a jogadores e aplicação de regras em um dos maiores servidores de Minecraft do mundo.",

      "contact.kicker": "Contato",
      "contact.title": "Vamos conversar",
      "contact.lead": "Se você precisa de alguém para operar uma comunidade, construir um mapa, publicar conteúdo no Workshop ou desenvolver um aplicativo que aguente a rotina de quem trabalha na ponta, me chama.",
      "contact.note": "Respondo no mesmo dia pelo WhatsApp ou e-mail.",

      "cm.lead": "Escolha o canal: WhatsApp e e-mail vão direto para mim; as redes mostram o que estou construindo.",
      "cm.close": "Fechar janela de contato",
      "cm.wa": "Chamar no WhatsApp",
      "cm.mail": "Enviar e-mail",
      "cm.ig": "Abrir o Instagram",
      "cm.steam": "Abrir o perfil na Steam",
      "cm.gh": "Abrir o GitHub",
      "cm.yt": "Abrir o YouTube",
      "cm.dc": "Adicionar no Discord",
      "cm.kind.direct": "Mensagem direta",
      "cm.kind.profile": "Perfil público",
      "cm.kind.repo": "Repositórios",
      "cm.kind.channel": "Canal",
      "cm.kind.friend": "Adicionar como amigo",

      "cv.kicker": "Currículo",
      "cv.title": "Levar uma versão resumida comigo",
      "cv.lead": "Currículo em PDF com trajetória, projetos e contatos — pronto para anexar ou imprimir.",
      "cv.button": "Baixar CV",
      "cv.note": "PDF · atualizado em 2026",

      "foot.role": "Servidores · Comunidades · Mods",
      "foot.loc": "Rio de Janeiro · Brasil"
    },

    en: {
      "meta.title": "oRenanDnv — Portfolio | Servers, communities and development",
      "meta.desc": "oRenanDnv's portfolio: Grand Chase server operations with 70+ players, Hypixel build team, DayZ mods on the Steam Workshop and development in Java, Luau and Python.",

      "a11y.skip": "Skip to content",
      "a11y.lang": "Language / Idioma",
      "a11y.menu": "Open menu",
      "a11y.nav": "Main navigation",
      "a11y.links": "Links",

      "nav.about": "About",
      "nav.exp": "Experience",
      "nav.projects": "Projects",
      "nav.contact": "Contact",

      "hero.kicker": "Portfolio · 2026",
      "hero.loc": "Rio de Janeiro · Brazil",
      "hero.role": "Servers · Communities · Mods",
      "hero.lead": "I've been running game communities since the private Grand Chase days — 70+ players online at once —, was a builder on the Hypixel build team, publish DayZ mods on the Steam Workshop, and write Java, Luau and Python for the tools that are missing.",
      "hero.cta1": "View projects",
      "hero.cta2": "Get in touch",

      "stat1.l": "Concurrent players",
      "stat1.s": "Private server",
      "stat2.l": "Published mods",
      "stat2.s": "Steam Workshop · DayZ",
      "stat3.l": "Languages",
      "stat3.s": "Java · Luau · Python",
      "stat4.l": "Builder",
      "stat4.s": "Minecraft · build team",

      "about.kicker": "About me",
      "about.title": "From private server to corporate app",
      "about.lead": "I operate, build and publish. The thread tying it all together is the same: keeping something working with real people using it every day.",
      "about.p1": "I started out operating game servers: setting things up, keeping them online, mediating conflicts and running the economy of a world that only works when the community trusts whoever is in charge. Sustaining more than 70 concurrent players was the project that taught me to actually operate. Later I came in through the build side: minigame maps, lobbies and details millions of players walk through without thinking.",
      "about.p2": "I carried the same discipline into modding and development. Today I publish content on the Steam Workshop — ChernaZ and Eternity —, write Java, Luau and Python, and build complete digital products, from the data model to the interface, like Companion.",
      "about.side.title": "What I do",
      "about.s1.t": "Server operations",
      "about.s1.d": "Uptime, economy, events and peak-load stability.",
      "about.s2.t": "Building and level design",
      "about.s2.d": "Maps, lobbies and playable scenes with review and testing.",
      "about.s3.t": "Modding and content",
      "about.s3.d": "DayZ: systems, clothing, bases and Workshop releases.",
      "about.s4.t": "Product and apps",
      "about.s4.d": "Android, offline use and operational reports.",

      "fact.age.k": "Age",
      "fact.age.u": "years",
      "fact.loc.k": "Born in",
      "fact.loc.v": "Rio de Janeiro · Brazil",
      "fact.lang.k": "Languages",
      "fact.focus.k": "Experience in",
      "fact.focus.v": "Servers, community, product and SQL",

      "langs.title": "Languages I work with",
      "langs.lead": "Where each one fits into what I do.",
      "langs.java": "Logic, internal tools and reading server code — the basis for understanding what runs underneath a game.",
      "langs.luau": "Roblox scripts: game systems, interfaces and prototypes you can test with players in the same session.",
      "langs.sql": "Table modeling, queries and reports: keeping an app's or an operation's data consistent and easy to query.",
      "langs.py": "Automation, build scripts, reports, PDFs and spreadsheets — the things that have to run on their own every day.",

      "gc.online": "70+ players at peak · private server",
      "gc.kicker": "PRIVATE SERVER · 70+ PLAYERS",
      "gc.title": "The community that taught me to operate",
      "gc.desc": "A private server run end to end: stability, internal economy, events calendar and moderation. Peak concurrency above 70 players came from fair progression, a weekly event and support answered the same day.",
      "gc.l1": "Stability under peak load",
      "gc.l2": "Balanced economy and progression",
      "gc.l3": "Weekly events and calendar",
      "gc.l4": "Staff, rules and mediation",
      "gc.cta": "Talk about server operations",

      "hyp.lead": "Maps, lobbies and islands built with process, review and testing.",
      "hyp.badge": "Builder · build team",
      "hyp.h": "Building for millions of players",
      "hyp.p1": "I was a builder on the build team, working on server assets: minigame maps, lobbies and seasonal reskins, SkyBlock islands and the armor stand details you see across the network. Every delivery goes through planning, blockout, detailing, a manager's review and testing with staff and the player council before it goes live.",
      "hyp.p2": "The challenge is building on an old version of the game, with a limited block palette, and still delivering something memorable — and playable. A pretty map that doesn't work in a match goes back to the drawing board.",
      "hyp.s1": "Planning and paper sketch",
      "hyp.s2": "Blockout: playable layout first",
      "hyp.s3": "Detailing and visual identity",
      "hyp.s4": "Review with the manager",
      "hyp.s5": "Testing with staff and players",
      "hyp.tag1": "Minigame maps",
      "hyp.tag2": "Lobbies and reskins",
      "hyp.tag3": "Level design",
      "hyp.cap1": "Lobby · long-distance read and focal point",
      "hyp.cap2": "Map · symmetry and routes",
      "hyp.cap3": "Work in progress · blockout and detail",
      "hyp.note": "Illustrative Minecraft-style images used as a reference for the build types — not screenshots of the server.",

      "skills.title": "Skills",
      "sk1.t": "Game servers",
      "sk1.d": "Installation, configuration, economy, events and stability under peak load.",
      "sk2.t": "DayZ modding",
      "sk2.d": "Enforce Script, assets, clothing and structures; releases, changelogs and Workshop support.",
      "sk3.t": "Community management",
      "sk3.d": "Staff, rules, conflict mediation and support in an international community.",
      "sk4.t": "Applications",
      "sk4.d": "Native Android, offline use, PDF and Excel generation and data sync.",
      "sk5.t": "Building and level design",
      "sk5.d": "Map reading, player flow, block palette and build review.",
      "sk6.t": "Release and support",
      "sk6.d": "Versioning, changelogs, support channels and player relations.",

      "exp.kicker": "Background",
      "exp.title": "Experience",
      "exp.lead": "Four fronts that complete each other: operate, build, publish and develop.",
      "exp.1.title": "70+ players at the same time",
      "exp.1.desc": "Operation of a private server: stability, economy, events and moderation. The peak above 70 concurrent players came from fair progression, a weekly event and same-day support.",
      "exp.2.title": "Builder on the build team",
      "exp.2.desc": "Minigame maps, lobbies and reskins, SkyBlock islands and armor stand details for one of the world's largest Minecraft servers — with blockout, manager review and testing with staff and players.",
      "exp.3.title": "ChernaZ: an entire server in mods",
      "exp.3.desc": "A 409 MB core with 54 published updates, 261 MB of bases and clan clothing. Together they keep the ChernaZ server running and gather 92 Workshop subscribers.",
      "exp.3.cta": "Open on Workshop",
      "exp.4.title": "Companion",
      "exp.4.desc": "Multi-company SaaS platform for business operations, with an Android app and a web panel for shifts, schedules, tasks, requests, goals, indicators and reports — with its own visual identity per organization.",
      "exp.4.cta": "View the project",

      "proj.kicker": "Projects",
      "proj.title": "What I have built",
      "proj.lead": "A server with 70+ players, builds on a major network, six DayZ mods and a multi-company SaaS platform.",

      "fp.badge": "Featured project",
      "fp.title": "Companion",
      "fp.sub": "SaaS platform for business operations, with an Android app and a web panel",
      "fp.desc": "SaaS platform for business operations management, with an Android app and a web panel. It organizes shifts, schedules, tasks, requests, goals, indicators and reports in a multi-company environment, with a customizable visual identity for each organization.",
      "fp.f1.t": "Android app",
      "fp.f1.d": "Shifts, schedules and tasks in the team's hands, with offline support.",
      "fp.f2.t": "Web panel",
      "fp.f2.d": "Management from the computer, on the same data as the app.",
      "fp.f3.t": "Multi-company architecture",
      "fp.f3.d": "Companies, branches and departments with isolated data.",
      "fp.f4.t": "White-label customization",
      "fp.f4.d": "Colors, typography, logo and light or dark mode per company.",
      "fp.f5.t": "People and structure",
      "fp.f5.d": "Employees, departments, branches and permissions.",
      "fp.f6.t": "Shifts, schedules and tasks",
      "fp.f6.d": "Operational routines organized and tracked.",
      "fp.f7.t": "Reports and indicators",
      "fp.f7.d": "Attendance, deliveries and pending items by period.",
      "fp.f8.t": "Offline with sync",
      "fp.f8.d": "Operations queue locally and sync when the connection returns.",
      "fp.tag1": "Android",
      "fp.tag2": "Web panel",
      "fp.tag3": "Multi-company",
      "fp.tag4": "White label",
      "fp.tag5": "Offline",
      "fp.note": "Own product, in continuous evolution.",
      "fp.cta": "Explore Companion",

      "dz.title": "DayZ · Steam Workshop",
      "dz.lead": "Six releases, summarized in the panel.",
      "dz.win": "dayz_workshop // 6 releases",
      "dz.win.meta": "92 subscribers",
      "dz.note": "A core with 54 published changelogs, bases and clothing integrated into the ChernaZ server; the Eternity packages cover Chernarus, Livonia and Deadfall.",
      "dz.1.desc": "The ChernaZ server base: economy, classes and internal systems, with 54 published updates.",
      "dz.2.kind": "BASES",
      "dz.2.desc": "Hand-built structures made to occupy the map without breaking the survival atmosphere.",
      "dz.3.kind": "CLOTHING",
      "dz.3.desc": "Clan identity through clothing and items integrated into the core and unlocked by permission.",
      "dz.cta": "Open on Workshop",
      "dz.extra.title": "Eternity — Chernarus, Livonia and Deadfall",
      "dz.extra.desc": "Compatibility packages that make the three maps of the Eternity project work together.",
      "dz.extra.cta": "See all 6 mods",

      "com.title": "Communities",
      "com.lead": "Where operations really happen: people online, clear rules and same-day support.",
      "com.1.role": "Private server",
      "com.1.desc": "Full operation: stability, economy, events and moderation. More than 70 concurrent players at peak.",
      "com.2.tag": "Staff",
      "com.2.role": "Administration · Minecraft",
      "com.2.desc": "Player support and rule enforcement on one of the world's largest Minecraft servers.",

      "contact.kicker": "Contact",
      "contact.title": "Let's talk",
      "contact.lead": "If you need someone to run a community, build a map, publish content on the Workshop or build an app that survives the routine of the people on the floor, reach out.",
      "contact.note": "I reply the same day on WhatsApp or e-mail.",

      "cm.lead": "Pick a channel: WhatsApp and e-mail reach me directly; the networks show what I'm building.",
      "cm.close": "Close contact window",
      "cm.wa": "Message me on WhatsApp",
      "cm.mail": "Send an e-mail",
      "cm.ig": "Open Instagram",
      "cm.steam": "Open the Steam profile",
      "cm.gh": "Open GitHub",
      "cm.yt": "Open YouTube",
      "cm.dc": "Add on Discord",
      "cm.kind.direct": "Direct message",
      "cm.kind.profile": "Public profile",
      "cm.kind.repo": "Repositories",
      "cm.kind.channel": "Channel",
      "cm.kind.friend": "Add as friend",

      "cv.kicker": "Résumé",
      "cv.title": "Take a shorter version with you",
      "cv.lead": "A PDF résumé with background, projects and contacts — ready to attach or print.",
      "cv.button": "Download CV",
      "cv.note": "PDF · updated in 2026",

      "foot.role": "Servers · Communities · Mods",
      "foot.loc": "Rio de Janeiro · Brazil"
    },

    es: {
      "meta.title": "oRenanDnv — Portafolio | Servidores, comunidades y desarrollo",
      "meta.desc": "Portafolio de oRenanDnv: operación de servidor de Grand Chase con 70+ jugadores, builder en Hypixel, mods de DayZ en Steam Workshop y desarrollo en Java, Luau y Python.",

      "a11y.skip": "Ir al contenido",
      "a11y.lang": "Idioma / Language",
      "a11y.menu": "Abrir menú",
      "a11y.nav": "Navegación principal",
      "a11y.links": "Enlaces",

      "nav.about": "Sobre mí",
      "nav.exp": "Experiencia",
      "nav.projects": "Proyectos",
      "nav.contact": "Contacto",

      "hero.kicker": "Portafolio · 2026",
      "hero.loc": "Río de Janeiro · Brasil",
      "hero.role": "Servidores · Comunidades · Mods",
      "hero.lead": "Administro comunidades de juegos desde la época de los servidores privados de Grand Chase —más de 70 jugadores simultáneos—, fui builder en el equipo de construcción de Hypixel, publico mods de DayZ en Steam Workshop y escribo en Java, Luau y Python para construir las herramientas que faltan.",
      "hero.cta1": "Ver proyectos",
      "hero.cta2": "Hablemos",

      "stat1.l": "Jugadores simultáneos",
      "stat1.s": "Servidor privado",
      "stat2.l": "Mods publicados",
      "stat2.s": "Steam Workshop · DayZ",
      "stat3.l": "Lenguajes",
      "stat3.s": "Java · Luau · Python",
      "stat4.l": "Builder",
      "stat4.s": "Minecraft · build team",

      "about.kicker": "Sobre mí",
      "about.title": "Del servidor privado a la app corporativa",
      "about.lead": "Opero, construyo y publico. El hilo que une todo es el mismo: mantener algo funcionando con gente real usándolo todos los días.",
      "about.p1": "Empecé operando servidores de juegos: configurar, mantener en línea, mediar conflictos y cuidar la economía de un mundo que solo funciona cuando la comunidad confía en quien lo administra. Sostener más de 70 jugadores simultáneos fue el proyecto que me enseñó a operar de verdad. Después entré por la construcción: mapas de minijuego, lobbies y detalles que millones de jugadores recorren sin pensar.",
      "about.p2": "Llevé la misma disciplina al modding y al desarrollo. Hoy publico contenido en Steam Workshop —ChernaZ y Eternity—, escribo en Java, Luau y Python y construyo productos digitales completos, del modelo de datos a la interfaz, como Companion.",
      "about.side.title": "Lo que hago",
      "about.s1.t": "Operación de servidores",
      "about.s1.d": "Estabilidad, economía, eventos y picos de acceso.",
      "about.s2.t": "Construcción y level design",
      "about.s2.d": "Mapas, lobbies y escenarios jugables con revisión y prueba.",
      "about.s3.t": "Modding y contenido",
      "about.s3.d": "DayZ: sistemas, ropa, bases y publicación en el Workshop.",
      "about.s4.t": "Producto y aplicaciones",
      "about.s4.d": "Android, uso sin conexión e informes operativos.",

      "fact.age.k": "Edad",
      "fact.age.u": "años",
      "fact.loc.k": "Nacido en",
      "fact.loc.v": "Río de Janeiro · Brasil",
      "fact.lang.k": "Lenguajes",
      "fact.focus.k": "Experiencia en",
      "fact.focus.v": "Servidores, comunidad, producto y SQL",

      "langs.title": "Lenguajes que entiendo",
      "langs.lead": "Dónde entra cada uno en lo que hago.",
      "langs.java": "Lógica, herramientas internas y lectura de código de servidor — la base para entender qué corre debajo de un juego.",
      "langs.luau": "Scripts para Roblox: sistemas de juego, interfaces y prototipos que se pueden probar con jugadores en la misma sesión.",
      "langs.sql": "Modelado de tablas, consultas e informes: mantener los datos de una app o de una operación consistentes y fáciles de consultar.",
      "langs.py": "Automatización, scripts de build, informes, PDF y planillas — lo que tiene que correr solo todos los días.",

      "gc.online": "70+ jugadores en el pico · servidor privado",
      "gc.kicker": "SERVIDOR PRIVADO · 70+ JOGADORES",
      "gc.title": "La comunidad que me enseñó a operar",
      "gc.desc": "Servidor privado mantenido de punta a punta: estabilidad, economía interna, calendario de eventos y moderación. El pico de más de 70 jugadores a la vez vino de progresión justa, evento cada semana y soporte respondido el mismo día.",
      "gc.l1": "Estabilidad en picos de acceso",
      "gc.l2": "Economía y progresión equilibradas",
      "gc.l3": "Eventos semanales y calendario",
      "gc.l4": "Staff, reglas y mediación",
      "gc.cta": "Hablar de operación de servidor",

      "hyp.lead": "Mapas, lobbies e islas construidos con proceso, revisión y prueba.",
      "hyp.badge": "Builder · equipo de construcción",
      "hyp.h": "Construir para millones de jugadores",
      "hyp.p1": "Fui builder en el equipo de construcción, a cargo de assets del servidor: mapas de minijuego, lobbies y reskins de temporada, islas de SkyBlock y los detalles de armor stand que aparecen por la red. Cada entrega pasa por planificación, blockout, detallado, revisión de un manager y prueba con staff y consejo de jugadores antes de salir al aire.",
      "hyp.p2": "El desafío es construir en una versión antigua del juego, con una paleta de bloques reducida, y aun así entregar algo memorable — y jugable. Un mapa bonito que no funciona en partida vuelve al tablero.",
      "hyp.s1": "Planificación y boceto en papel",
      "hyp.s2": "Blockout: primero el layout jugable",
      "hyp.s3": "Detallado e identidad visual",
      "hyp.s4": "Revisión con el manager",
      "hyp.s5": "Prueba con staff y jugadores",
      "hyp.tag1": "Mapas de minijuego",
      "hyp.tag2": "Lobbies y reskins",
      "hyp.tag3": "Level design",
      "hyp.cap1": "Lobby · lectura a distancia y punto focal",
      "hyp.cap2": "Mapa · simetría y rutas",
      "hyp.cap3": "Obra · blockout y detalle",
      "hyp.note": "Imágenes ilustrativas en estilo Minecraft, usadas como referencia de las tipologías de build — no son capturas del servidor.",

      "skills.title": "Habilidades",
      "sk1.t": "Servidores de juegos",
      "sk1.d": "Instalación, configuración, economía, eventos y estabilidad en picos de acceso.",
      "sk2.t": "Modding DayZ",
      "sk2.d": "Enforce Script, assets, ropa y estructuras; publicación, changelog y soporte en el Workshop.",
      "sk3.t": "Gestión de comunidad",
      "sk3.d": "Staff, reglas, mediación de conflictos y atención en comunidad internacional.",
      "sk4.t": "Aplicaciones",
      "sk4.d": "Android nativo, uso sin conexión, generación de PDF y Excel y sincronización de datos.",
      "sk5.t": "Construcción y level design",
      "sk5.d": "Lectura de mapa, flujo de jugador, paleta de bloques y revisión de build.",
      "sk6.t": "Publicación y soporte",
      "sk6.d": "Versionado, changelogs, canales de soporte y relación con jugadores.",

      "exp.kicker": "Trayectoria",
      "exp.title": "Experiencia",
      "exp.lead": "Cuatro frentes que se complementan: operar, construir, publicar y desarrollar.",
      "exp.1.title": "Más de 70 jugadores a la vez",
      "exp.1.desc": "Operación de un servidor privado: estabilidad, economía, eventos y moderación. El pico de más de 70 jugadores simultáneos vino de progresión justa, evento cada semana y soporte el mismo día.",
      "exp.2.title": "Builder en el equipo de construcción",
      "exp.2.desc": "Mapas de minijuego, lobbies y reskins, islas de SkyBlock y detalles de armor stand para uno de los servidores de Minecraft más grandes del mundo — con blockout, revisión de manager y prueba con staff y jugadores.",
      "exp.3.title": "ChernaZ: un servidor entero en mods",
      "exp.3.desc": "Un core de 409 MB con 54 actualizaciones publicadas, bases de 261 MB y ropa de clan. El conjunto sostiene la operación del servidor ChernaZ y reúne 92 suscriptores en el Workshop.",
      "exp.3.cta": "Ver en el Workshop",
      "exp.4.title": "Companion",
      "exp.4.desc": "Plataforma SaaS multiempresa de gestión operativa, con aplicación Android y panel web para jornadas, horarios, tareas, solicitudes, metas, indicadores e informes — con identidad visual propia por organización.",
      "exp.4.cta": "Ver el proyecto",

      "proj.kicker": "Proyectos",
      "proj.title": "Lo que he construido",
      "proj.lead": "Un servidor con 70+ jugadores, builds en una gran red, seis mods de DayZ y una plataforma SaaS multiempresa.",

      "fp.badge": "Proyecto destacado",
      "fp.title": "Companion",
      "fp.sub": "Plataforma SaaS de gestión operativa, con aplicación Android y panel web",
      "fp.desc": "Plataforma SaaS de gestión operativa empresarial, con aplicación Android y panel web. Permite organizar jornadas, horarios, tareas, solicitudes, metas, indicadores e informes en un entorno multiempresa, con identidad visual personalizable para cada organización.",
      "fp.f1.t": "Aplicación Android",
      "fp.f1.d": "Jornada, horario y tareas en manos del equipo, con funcionamiento sin conexión.",
      "fp.f2.t": "Panel web",
      "fp.f2.d": "Gestión desde la computadora, con la misma base de datos de la aplicación.",
      "fp.f3.t": "Arquitectura multiempresa",
      "fp.f3.d": "Empresas, sucursales y sectores con datos aislados.",
      "fp.f4.t": "Personalización white label",
      "fp.f4.d": "Colores, tipografía, logotipo y modo claro u oscuro por empresa.",
      "fp.f5.t": "Personas y estructura",
      "fp.f5.d": "Empleados, sectores, sucursales y permisos.",
      "fp.f6.t": "Jornadas, horarios y tareas",
      "fp.f6.d": "Rutinas operativas organizadas y acompañadas.",
      "fp.f7.t": "Informes e indicadores",
      "fp.f7.d": "Visión de presencias, entregas y pendientes por período.",
      "fp.f8.t": "Sin conexión con sincronización",
      "fp.f8.d": "Las operaciones quedan en la cola local y se sincronizan al reconectar.",
      "fp.tag1": "Android",
      "fp.tag2": "Panel web",
      "fp.tag3": "Multiempresa",
      "fp.tag4": "White label",
      "fp.tag5": "Sin conexión",
      "fp.note": "Producto propio, en evolución continua.",
      "fp.cta": "Conocer el Companion",

      "dz.title": "DayZ · Steam Workshop",
      "dz.lead": "Seis publicaciones, resumidas en el panel.",
      "dz.win": "dayz_workshop // 6 publicaciones",
      "dz.win.meta": "92 suscriptores",
      "dz.note": "Un core con 54 changelogs publicados, bases y ropa integradas al servidor ChernaZ; los paquetes Eternity cubren Chernarus, Livonia y Deadfall.",
      "dz.1.desc": "Base del servidor ChernaZ: economía, clases y sistemas internos, con 54 actualizaciones publicadas.",
      "dz.2.kind": "BASES",
      "dz.2.desc": "Estructuras construidas a mano para ocupar el mapa sin romper la atmósfera de supervivencia.",
      "dz.3.kind": "ROPA",
      "dz.3.desc": "Identidad de clan en ropa y objetos integrados al core, habilitados por permiso.",
      "dz.cta": "Abrir en el Workshop",
      "dz.extra.title": "Eternity — Chernarus, Livonia y Deadfall",
      "dz.extra.desc": "Paquetes de compatibilidad que hacen funcionar juntos los tres mapas del proyecto Eternity.",
      "dz.extra.cta": "Ver los 6 mods",

      "com.title": "Comunidades",
      "com.lead": "Donde la operación ocurre de verdad: gente en línea, reglas claras y soporte el mismo día.",
      "com.1.role": "Servidor privado",
      "com.1.desc": "Operación completa: estabilidad, economía, eventos y moderación. Más de 70 jugadores simultáneos en el pico.",
      "com.2.tag": "Staff",
      "com.2.role": "Administración · Minecraft",
      "com.2.desc": "Soporte a jugadores y aplicación de reglas en uno de los servidores de Minecraft más grandes del mundo.",

      "contact.kicker": "Contacto",
      "contact.title": "Hablemos",
      "contact.lead": "Si necesitas a alguien para operar una comunidad, construir un mapa, publicar contenido en el Workshop o desarrollar una aplicación que aguante la rutina de quien trabaja en el piso, escríbeme.",
      "contact.note": "Respondo el mismo día por WhatsApp o correo.",

      "cm.lead": "Elige un canal: WhatsApp y correo llegan directo a mí; las redes muestran lo que estoy construyendo.",
      "cm.close": "Cerrar la ventana de contacto",
      "cm.wa": "Escribirme por WhatsApp",
      "cm.mail": "Enviar correo",
      "cm.ig": "Abrir Instagram",
      "cm.steam": "Abrir el perfil de Steam",
      "cm.gh": "Abrir GitHub",
      "cm.yt": "Abrir YouTube",
      "cm.dc": "Agregar en Discord",
      "cm.kind.direct": "Mensaje directo",
      "cm.kind.profile": "Perfil público",
      "cm.kind.repo": "Repositorios",
      "cm.kind.channel": "Canal",
      "cm.kind.friend": "Agregar como amigo",

      "cv.kicker": "Currículum",
      "cv.title": "Llevar una versión resumida conmigo",
      "cv.lead": "Currículum en PDF con trayectoria, proyectos y contactos — listo para adjuntar o imprimir.",
      "cv.button": "Descargar CV",
      "cv.note": "PDF · actualizado en 2026",

      "foot.role": "Servidores · Comunidades · Mods",
      "foot.loc": "Río de Janeiro · Brasil"
    }
  };

  var STORAGE_KEY = "orenandnv-lang";
  var LANGS = ["pt", "en", "es"];

  function readSavedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return LANGS.indexOf(saved) >= 0 ? saved : "pt";
    } catch (err) {
      return "pt";
    }
  }

  function applyLang(lang) {
    var t = DICT[lang] || DICT.pt;

    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t[el.getAttribute("data-i18n")];
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = t[el.getAttribute("data-i18n-aria")];
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    if (t["meta.title"]) document.title = t["meta.title"];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && t["meta.desc"]) metaDesc.setAttribute("content", t["meta.desc"]);

    markBrandWords(document.body);

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (err) {}
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-set-lang"));
    });
  });

  applyLang(readSavedLang());

  /* ---------- menu mobile ---------- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("open"));
    });
  }

  if (nav) {
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setNav(false); });
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setNav(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) setNav(false);
  });

  /* ---------- link ativo conforme a seção ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.getAttribute("id");
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- janela de contato ---------- */
  var contactModal = document.getElementById("contactModal");
  var contactTriggers = Array.prototype.slice.call(document.querySelectorAll("[data-open-contact]"));
  var contactClosers = contactModal ? Array.prototype.slice.call(contactModal.querySelectorAll("[data-close-contact]")) : [];
  var contactReturnFocus = null;
  var contactCloseTimer = null;

  function openContact() {
    if (!contactModal || contactModal.classList.contains("is-open")) return;
    if (contactCloseTimer) {
      window.clearTimeout(contactCloseTimer);
      contactCloseTimer = null;
    }
    contactReturnFocus = document.activeElement;
    setNav(false);
    contactModal.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(function () { contactModal.classList.add("is-open"); });
    var closeBtn = contactModal.querySelector(".cmodal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeContact() {
    if (!contactModal || !contactModal.classList.contains("is-open")) return;
    contactModal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    contactCloseTimer = window.setTimeout(function () {
      contactModal.hidden = true;
      contactCloseTimer = null;
    }, 230);
    if (contactReturnFocus && typeof contactReturnFocus.focus === "function") {
      contactReturnFocus.focus();
    }
  }

  contactTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      openContact();
    });
  });

  contactClosers.forEach(function (el) {
    el.addEventListener("click", closeContact);
  });

  if (contactModal) {
    document.addEventListener("keydown", function (event) {
      if (!contactModal.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeContact();
        return;
      }

      if (event.key !== "Tab") return;

      var focusables = Array.prototype.slice.call(contactModal.querySelectorAll("a[href], button"));
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- marcas na fonte original (Hypixel · Grand Chase) ---------- */
  function markBrandWords(root) {
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var found = [];
    var node = walker.nextNode();

    while (node) {
      var parent = node.parentNode;
      var already = parent && parent.nodeType === 1 && parent.classList &&
        (parent.classList.contains("mc") || parent.classList.contains("gc"));
      if (!already && node.nodeValue && BRAND_RE.test(node.nodeValue)) found.push(node);
      node = walker.nextNode();
    }

    found.forEach(function (textNode) {
      var parts = textNode.nodeValue.split(BRAND_RE);
      var frag = document.createDocumentFragment();
      parts.forEach(function (part, index) {
        if (index % 2 === 1) {
          var span = document.createElement("span");
          span.className = /^hypixel$/i.test(part) ? "mc" : "gc";
          span.textContent = part;
          frag.appendChild(span);
        } else if (part) {
          frag.appendChild(document.createTextNode(part));
        }
      });
      textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  markBrandWords(document.body);

  /* ---------- idade calculada a partir do ano de nascimento ---------- */
  var BIRTH_YEAR = 2003;
  var currentYear = new Date().getFullYear();
  var age = currentYear - BIRTH_YEAR;

  document.querySelectorAll("[data-age]").forEach(function (el) {
    el.textContent = String(age);
  });

  /* ---------- ano no rodapé ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(currentYear);
})();
