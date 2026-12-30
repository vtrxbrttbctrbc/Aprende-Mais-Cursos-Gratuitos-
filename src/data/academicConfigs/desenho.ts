import {
  activitySpec as a,
  assessmentSpec as e,
  lessonSpec as l,
  projectSpec as p,
  type CourseConfig,
} from "../academic";

export const DESENHO_ACADEMIC: CourseConfig = {
  area: "Artes Visuais e Animação",
  category: "Desenho Detalhado e Animação 2D",
  name: "Desenho Detalhado e Animação 2D",
  shortTitle: "Formação Técnica em Desenho e Animação 2D",
  title: "Desenho Detalhado e Animação 2D: Construção, Atuação e Produção",
  description:
    "Formação técnica avançada em desenho de personagens e cenários, princípios clássicos da animação 2D, timing, spacing, deformação e alongamento, storyboard, clean-up, atuação e pós-produção.",
  longDescription:
    "A formação conecta desenho de observação, construção de volumes e produção de animação. O aluno avança de estudo de forma e anatomia para storyboard, layout, animação de personagens, sincronização labial, finalização e desenvolvimento de um episódio completo, com projetos e rúbricas técnicas.",
  level: "Avançado",
  objectives: [
    "Construir personagens, volumes e cenários com anatomia, perspectiva e luz.",
    "Aplicar princípios clássicos da animação, timing, spacing e deformação e alongamento.",
    "Produzir storyboards, layouts e animações com clean-up e finalização técnica.",
    "Desenvolver sincronização labial, expressões e atuação em animação 2D.",
    "Organizar fluxo de produção, edição, pós-produção e portfólio de um episódio completo.",
  ],
  prerequisites: [
    "Noções básicas de desenho e uso de um software de ilustração ou animação.",
    "Para os módulos avançados, recomenda-se concluído o estudo de forma, perspectiva e anatomia.",
    "Não é necessário equipamento profissional para os exercícios iniciais.",
  ],
  competencies: [
    "Construção anatômica e espacial de personagens e cenários.",
    "Planejamento de storyboard, layout e composição visual.",
    "Animação de timing, spacing, deformação e atuação.",
    "Sincronização labial, clean-up, finalização e pós-produção.",
  ],
  completionCriteria: [
    "O episódio final deve apresentar processo, revisões e arquivos organizadas.",
    "O certificado atesta conclusão da formação técnica, sem substitui de formação em software ou experiência profissional.",
  ],
  modules: [
    {
      title: "Fundamentos Avançados de Desenho e Construção",
      description: "Observação, traço, composição, perspectiva, luz e anatomia aplicada.",
      disciplines: [
        {
          title: "Materiais, Traço e Observação",
          description: "Controle de movimento, pressão e leitura de formas.",
          objectives: ["Controlar traço e pressão.", "Observar proporções antes de detalhar."],
          activity: a("Estudo de observação em camadas", "Desenhar um objeto em três camadas.", ["Faça um gesto rápido e solto.", "Construa volumes e só depois adicione detalhes."], "Três estudos e comparação das camadas.", 90, ["Gesto e proporção preservados.", "Detalhe não substitui construção."]),
          assessment: e("Avaliação de observação", "Verificação de construção e traço.", ["Forma geral identificável.", "Proporções observadas com atenção."], 45),
        },
        {
          title: "Composição, Perspectiva e Volumes",
          description: "Ponto de vista, pontos de fuga e construção espacial.",
          objectives: ["Aplicar perspectiva linear.", "Construir volumes em espaço."],
          activity: a("Cenário em perspectiva", "Construir um corredor com dois pontos de fuga.", ["Defina horizonte e pontos de fuga.", "Construa volumes e verifique convergência."], "Desenho de cenário com linhas de construção.", 120, ["Horizonte e fugas coerentees.", "Volumes mantêm proporção."]),
          assessment: e("Avaliação espacial", "Verificação de perspectiva e volume.", ["Linhas de fuga coerentees.", "Espaço legível."], 60),
          newLessons: [
            l("Perspectiva avançada de dois e três pontos de fuga", 90, "Perspectiva de dois pontos de fuga organiza retas horizontais; o terceiro ponto ajuda a representar altura e inclinação. A escolha depende do ponto de vista.", "Construa uma caixa em dois pontos de fuga e depois inclua uma visão de cima ou de baixo.", "Desenhe um cenário com três pontos de fuga e justifique o horizonte.", "Verifique se as retas paralelas convergem para os pontos corretos antes de adicionar detalhes."),
            l("Construção de formas e volumes em espaço", 90, "Formas simples como caixa, cilindro e esfera permitem construir objetos complexos sem perder proporção.", "Decompõe um objeto cotidiano em três formas básicas.", "Construa uma natureza-morta usando apenas volumes e sombras simples.", "Comece pelo envelope geral e só depois defina contornos."),
          ],
        },
        {
          title: "Luz, Valor e Anatomia Aplicada",
          description: "Escala de valores, luz e construção do corpo em movimento.",
          objectives: ["Controlar contraste e volume.", "Aplicar anatomia simplificada ao gesto."],
          activity: a("Estudo de luz e gesto", "Relacionar escala de valores à construção de um corpo.", ["Crie uma escala de cinco valores.", "Desenhe um gesto e aplique luz e sombra nos volumes."], "Estudo de valor e gesto anatômico.", 120, ["Valores diferenciados.", "Anatomia simplificada preserva movimento."]),
          assessment: e("Avaliação de luz e anatomia", "Verificação de volume e gesto.", ["Luz descreve volume.", "Gesto mantém ação do corpo."], 60),
          newLessons: [
            l("Luz, sombra e escala de valores", 90, "Escala de valores organiza luz, semitons e sombra. O contraste descreve volume e ajuda a leitura da forma.", "Produza uma escala de cinco valores e aplique-a a um objeto simples.", "Compare duas iluminação de um mesmo objeto e observe a mudança de volume.", "Não use preto para substituir todas as sombras; preserve a escala de valores."),
            l("Anatomia e construção do corpo", 90, "Ossos, músculos e massas Corporal formam a estrutura do corpo. A construção simplificada ajuda a manter proporção e movimento.", "Desenhe um corpo usando linhas de ação, caixa do tronco e massas principais.", "Compare duas posições e identifique como ossos e músculos mudam.", "Use referência anatômica e não decore proporções sem observar o movimento."),
            l("Proporções e gesto em movimento", 90, "Gesto captura linha de ação, ritmo e peso antes dos detalhes. Proporções devem servir ao movimento.", "Faça cinco gestos rápidos de diferentes durações.", "Revisite um gesto longo e corrija proporção e linha de ação.", "Se o gesto perde energia, reduza detalhes e volte à linha de ação."),
          ],
        },
      ],
      project: p("Projeto 1 — Construção e anatomia", "Construir um personagem e um cenário com perspectiva, luz e anatomia.", ["Estudos de forma e perspectiva.", "Personagem com construção anatômica.", "Cena com luz e valores."], ["Volumes e proporção coerentees.", "Perspectiva e luz descrevem espaço."], 720),
    },
    {
      title: "Personagem, Cenário e Storyboarding",
      description: "Design de personagem, layout, composição e planejamento visual de cenas.",
      disciplines: [
        {
          title: "Formas, Proporção e Perspectiva",
          description: "Construção de objetos e espaços a partir de formas.",
          objectives: ["Construir objetos em perspectiva.", "Controlar proporção comparativa."],
          activity: a("Natureza-morta construída", "Desenhar objetos com volumes e perspectiva.", ["Construa envelopes básicos.", "Verifique proporções e ponto de vista."], "Natureza-morta com linhas de construção.", 120, ["Volumes coerentees.", "Ponto de vista identificado."]),
          assessment: e("Avaliação de forma", "Verificação de construção e proporção.", ["Forma geral correta.", "Proporção comparativo preservada."], 45),
        },
        {
          title: "Design de Personagem e Layout",
          description: "Silhueta, construção de personagem e composição de cena.",
          objectives: ["Criar silhueta legível.", "Planejar layout e composição."],
          activity: a("Silhueta e layout de cena", "Criar um personagem e distribuir elementos na cena.", ["Crie três silhuetas e escolha uma.", "Organize-personagem, cenário e elementos de foco."], "Silhuetas e layout com composição.", 150, ["Silhueta legível em tamanho pequeno.", "Composição guia o olhar."]),
          assessment: e("Avaliação de design", "Verificação de legibilidade e composição.", ["Personagem distinguível.", "Layout organiza a ação."], 60),
          newLessons: [
            l("Design de personagem e silhueta", 90, "Silhueta resume a leitura do personagem em tamanho pequeno. Forma, postura e proporcional ajudam a construir personalidade sem depender de detalhes.", "Crie três silhuetas para a mesma personagem e teste qual comunica melhor sua função.", "Desenhe um personagem em três escalas e verifique a legibilidade.", "Evite silhuetas idênticas para personagens com funções diferentes."),
            l("Layout e composição de cenas", 90, "Layout define espaço, profundidade e posição dos elementos. Composição organiza foco, movimento e relação entre personagem e cenário.", "Crie três layouts para a mesma cena e compare foco e profundidade.", "Posicione um personagem para guiar a ação sem perder espaço para movimento.", "A composição deve servir à cena, não apenas decoração."),
          ],
        },
        {
          title: "Storyboarding e Construção de Ambientes",
          description: "Planejamento de planos, transições e profundidade de cenários.",
          objectives: ["Produzir storyboard funcional.", "Construir ambientes com profundidade."],
          activity: a("Storyboard de uma sequência", "Planejar quatro planos de uma ação.", ["Defina objetivo de cada plano.", "Desenhe pranchas e indique transições."], "Storyboard com legenda de decisões.", 180, ["Cada plano tem função.", "Continuidade espacial preservada."]),
          assessment: e("Avaliação de storyboard", "Verificação de planos e continuidade.", ["Sequência compreensível.", "Transições justificadas."], 60),
          newLessons: [
            l("Storyboarding profissional", 90, "Storyboard organiza ação, composição, duração e transição antes da produção. Ele deve comunicar a sequência com clareza.", "Planeje uma sequência de quatro pranchas e registre duração estimada e função de cada plano.", "Revise uma prancha para eliminar informação visual redundante.", "Storyboard é uma ferramenta de decisão, não uma obrigação de desenhar cada detalhe."),
            l("Layout e composição de cenários", 90, "Layout de cenário organiza profundidade, caminho de movimento e pontos de interesse. Ele conecta personagens e ambiente.", "Crie um layout com primeiro, segundo e terceiro plano.", "Reposicione elementos para criar uma linha de movimento clara.", "Use profundidade para orientar a ação e não apenas para decoração."),
            l("Desenho de ambientes e profundidade", 90, "Profundidade pode ser construída por perspectiva, sobreposição, escala e contraste. Cada recurso ajuda a organizar o espaço.", "Desenhe um ambiente usando três recursos de profundidade.", "Compare duas composições e identifique qual facilita a leitura da ação.", "Reduza detalhamento ao fundo para preservar hierarquia visual."),
          ],
        },
      ],
      project: p("Projeto 2 — Personagem, cenário e storyboard", "Desenvolver um personagem, um cenário e uma sequência de storyboard.", ["Três silhuetas e desenho final.", "Layout de cenário com profundidade.", "Storyboard de quatro pranchas."], ["Personagem legível e consistente.", "Cenário com espaço coerentee.", "Storyboard comunica ação e transição."], 840),
    },
    {
      title: "Princípios Clássicos da Animação e Timing",
      description: "Timing, spacing, deformação e alongamento, arcos e física simplificada.",
      disciplines: [
        {
          title: "Luz, Valor e Composição",
          description: "Contraste, foco e espaço negativo na imagem.",
          objectives: ["Controlar contraste e foco.", "Usar espaço negativo com intenção."],
          activity: a("Estudo de composição em valores", "Organizar uma imagem em escalas de valor.", ["Defina luz principal e área de foco.", "Ajuste contraste e espaço negativo."], "Estudo comparativo de composição.", 120, ["Foco identificável.", "Contraste comunica hierarquia."]),
          assessment: e("Avaliação visual", "Verificação de valor e composição.", ["Hierarquia visual clara.", "Espaço negativo com função."], 45),
        },
        {
          title: "Princípios Clássicos e Timing",
          description: "Antecipação, continuidade do movimento, timing e spacing.",
          objectives: ["Aplicar princípios de animação.", "Controlar distância entre poses."],
          activity: a("Animação de uma bola", "Animar uma bola com timing e spacing diferentes.", ["Crie três versões com espaçamentos diferentes.", "Observe peso, arco e ritmo."], "Três animações e análise comparativa.", 150, ["Spacing produz ritmo legível.", "Movimento transmite peso."]),
          assessment: e("Avaliação de timing", "Verificação de ritmo e spacing.", ["Timing coerentee com ação.", "Spacing controla aceleração."], 60),
          newLessons: [
            l("Princípios clássico da animação", 90, "Antecipação, continuidade do movimento, arcos e exagero ajudam a comunicar força e intenção. Eles devem servir à ação, não a exagero gratuito.", "Anima curtos movimentos e identifique onde antecipação e continuidade do movimento aparecem.", "Aplique antecipação a um objeto antes de uma ação e observe a mudança de leitura.", "Exagero deve reforçar a intenção, não esconder problema de construção."),
            l("Timing e spacing", 90, "Timing é a duração e ordem dos eventos; spacing é a distância entre poses. Juntos controlam velocidade, peso e ritmo.", "Anima uma bola em três spacings e compare aceleração e desaceleração.", "Crie uma ação com spacing estreito no início e mais amplo na queda.", "Não confunda velocidade com número de quadros; observe o espaço entre poses."),
          ],
        },
        {
          title: "Deformação e alongamento e Movimento de Objetos",
          description: "Deformação, arcos e continuidade do movimento em objetos e elementos.",
          objectives: ["Aplicar deformação e alongamento com controle.", "Construir arcos e continuidade do movimento."],
          activity: a("Movimento com deformação e alongamento", "Animar uma bola elástica e um objeto rígido.", ["Aplique deformação apenas onde o material permitir.", "Compare peso e ritmo dos dois objetos."], "Duas animações comparadas.", 150, ["Deformação coerentee com material.", "Objeto rígido preserva forma."]),
          assessment: e("Avaliação de movimento", "Verificação de deformação e arco.", ["deformação e alongamento controlado.", "Movimento segue arco plausível."], 60),
          newLessons: [
            l("deformação e alongamento e deformação", 90, "deformação e alongamento exagera a deformação para comunicar elasticidade e força. Materiais rígidos devem preservar forma.", "Anima uma bola elástica e um objeto de metal com deformações diferentes.", "Reduza o exagero até manter legibilidade e peso.", "Deformação excessiva pode destruir volume e proporção."),
            l("Arco, antecipação e continuidade do movimento", 90, "Arco descreve trajetória natural; antecipação prepara a ação; continuidade do movimento prolonga o movimento após a parada principal.", "Anima um objeto pendurado e identifique arco e continuidade do movimento.", "Adicione antecipação a uma ação e compare as versões.", "Observe a trajetória antes de adicionar detalhes de interpolação."),
            l("Animação de objetos e física simplificada", 90, "Física simplificada usa massa, gravidade, resistência e pontos de apoio para prever movimento.", "Anima um objeto caindo e registre como massa e gravidade alteram o spacing.", "Crie uma animação de pêndulo e observe arco e continuidade do movimento.", "A física deve comunicar peso e material, não ser uma simulação perfeita."),
          ],
        },
      ],
      project: p("Projeto 3 — princípios e timing", "Animar estudos de movimento com princípios clássicos e controle de spacing.", ["Animação de bola e objeto.", "Estudo de deformação e alongamento.", "Análise de timing e arco."], ["Movimento legível e coerentee.", "Deformação e spacing controlada."], 840),
    },
    {
      title: "Animação de Personagens e Atuação",
      description: "Gesto, expressões, sincronização labial e atuação em animação 2D.",
      disciplines: [
        {
          title: "Gesto, Proporção e Anatomia",
          description: "Construção do corpo e movimento anatômico.",
          objectives: ["Manter gesto e proporção.", "Aplicar massas musculares ao movimento."],
          activity: a("Gesto animado", "Criar gestos e verificar construção anatômica.", ["Desenhe linha de ação e massas principais.", "Verifique proporção em poses extremas."], "Sequência de gestos com construção.", 150, ["Linha de ação preservada.", "Anatomia simplificada coerentee."]),
          assessment: e("Avaliação anatômica", "Verificação de gesto e proporção.", ["Movimento plausível.", "Volumes preservados."], 45),
        },
        {
          title: "Mãos, Pés e Atuação",
          description: "Movimento de extremidades, expressões e intenção.",
          objectives: ["Animar mãos e pés com peso.", "Construir expressão com intenção."],
          activity: a("Atuação com mãos e expressões", "Animar uma ação usando mãos, rosto e postura.", ["Defina intenção da ação.", "Sincronize movimento de mãos, corpo e expressão."], "Animação curta com análise de atuação.", 180, ["Intenção identificável.", "Partes do corpo werkte em conjunto."]),
          assessment: e("Avaliação de atuação", "Verificação de expressão e movimento.", ["Emoção comunicada por comportamento.", "Movimento coerente com intenção."], 60),
          newLessons: [
            l("Animação de mãos e pés", 90, "Mãos e pés ajudam a comunicar peso, equilíbrio e intenção. Eles devem seguir a linha de ação e o centro de massa.", "Anime uma caminhada e observe apoio dos pés e movimento das mãos.", "Crie uma pose de peso e verifique equilíbrio antes de animar.", "Evite mãos flutuantes sem relação com a ação do corpo."),
            l("Expressões e atuação", 90, "Expressão é resultado de intenção, relacionamento e contexto. Ela deve emerger de comportamento, não de troca isolada de feições.", "Anima três expressões para a mesma fala e compare intenção.", "Construa uma reação com olhos, boca e postura coordenada.", "Atuação forte começa pela intenção e pela relação com outro personagem."),
          ],
        },
        {
          title: "Rosto, Sincronização Labial e Atuação",
          description: "Expressões faciais, sincronização labial e controle de atuação.",
          objectives: ["Animar rostos expressivos.", "Sincronizar fala e movimento labial."],
          activity: a("Sincronização labial em 2D", "Sincronizar uma fala curta com poses labiais.", ["Divida a fala em sílabas e sons.", "Crie poses labiais e revise timing com áudio."], "Sequência labial e arquivo de timing.", 180, ["Fala e boca sincronizadas.", "Expressão mantém intenção."]),
          assessment: e("Avaliação de sincronização", "Verificação de timing labial e atuação.", ["Sons e boca coerentees.", "Atuação preservada."], 60),
          newLessons: [
            l("Animação de rosto e expressões", 90, "Rosto comunica emoção por mudanças de forma, direção de olhar e tensão muscular. Expressões devem seguir a intenção da cena.", "Desenhe uma expressão neutra e três variações de intenção.", "Anima uma reação sem mover todo o corpo, preservando volumes.", "Evite expressões genéricas quando a história pede algo específico."),
            l("Sincronização labial em animação 2D", 90, "Sincronização labial combina sons, sílabas e poses de boca. Ela deve respeitar timing e manter expressão do personagem.", "Transcreva uma frase em sílabas e desenhe poses para vogais e consoantes.", "Sincronize com áudio e ajuste spacing sem perder a atuação.", "Não force cada som a ser perfeito; preserve clareza e intenção."),
            l("Atuação e clean-up de animação", 90, "Atuação é a interpretação do movimento; clean-up corrige desenho e continuidade sem apagar a atuação.", "Revise uma animação quanto a saltos de desenho e continuidade.", "Faça clean-up em uma sequência e compare antes e depois.", "Corrigir técnica não deve eliminar a expressão da atuação."),
          ],
        },
      ],
      project: p("Projeto 4 — Atuação e sincronização labial", "Animar uma cena curta com atuação, expressões e sincronização labial.", ["Storyboards e poses-chave.", "Animação com sincronização labial.", "Relatório de clean-up e atuação."], ["Atuação coerentee com a cena.", "Sincronização legível e técnica preservada."], 900),
    },
    {
      title: "Produção, Clean-up e Pós-produção",
      description: "Clean-up, finalização, rigging 2D, composição, edição e fluxo de produção.",
      disciplines: [
        {
          title: "Rosto, Luz e Texturas",
          description: "Construção facial, luz e texturas.",
          objectives: ["Construir volumes faciais.", "Aplicar texturas com controle."],
          activity: a("Estudo de rosto e textura", "Construir rosto e aplicar textura controlada.", ["Defina volumes e direção da luz.", "Aplique textura sem perder forma."], "Estudo facial com textura.", 150, ["Volumes preservados.", "Textura descreve superfície."]),
          assessment: e("Avaliação de acabamento", "Verificação de volume e textura.", ["Forma identificável.", "Textura não apaga construção."], 45),
        },
        {
          title: "Clean-up, Finalização e Rigging 2D",
          description: "Correção de desenhos, controle de movimento e finalização.",
          objectives: ["Fazer clean-up sem perder atuação.", "Organizar controles de rigging 2D."],
          activity: a("Clean-up e rigging simples", "Corrigir uma sequência e organizar controles básicos.", ["Identifique saltos de desenho.", "Crie controles simples e revise movimento."], "Sequência corrigida e controles organizados.", 180, ["Desenhos consistentes.", "Movimento preserva atuação."]),
          assessment: e("Avaliação de produção", "Verificação de clean-up e organização.", ["Continuidade técnica preservada.", "Controles fáceis de entender."], 60),
          newLessons: [
            l("Clean-up e finalização", 90, "Clean-up corrige traço, volume e continuidade. Finalização organiza cor, linha e elementos para composição.", "Revise uma sequência quanto a desenho duplicado e continuidade.", "Aplique finalização simples e compare com a versão original.", "Clean-up deve preservar a atuação e a intenção da animação."),
            l("Rigging 2D e controle de movimentos", 90, "Rigging 2D organiza ossos, controles e hierarquia de movimento. Ele permite animar partes sem redesenhar tudo.", "Crie uma hierarquia simples para um personagem de papel.", "Anima uma ação e identifique quais controles precisam de ajuste.", "Controles devem facilitar a atuação, não complicar o fluxo de trabalho."),
          ],
        },
        {
          title: "Composição, Edição e Fluxo de produção",
          description: "Composição digital, edição, pós-produção e organização de arquivos.",
          objectives: ["Compor elementos e organizar fluxo de produção.", "Preparar arquivos para edição."],
          activity: a("Composição e edição de uma cena", "Compor camadas e editar uma cena curta.", ["Organize camadas e composição.", "Edite corte, som e tempo da cena."], "Cena editada e lista de arquivos.", 180, ["Camadas organizadas.", "Edição preserva ritmo e Atuação."]),
          assessment: e("Avaliação de pós-produção", "Verificação de composição e organização.", ["Elementos compostos coerenteemente.", "Arquivo e fluxo de produção documentados."], 60),
          newLessons: [
            l("Composição e iluminação digital", 90, "Composição digital combina camadas, cor e luz. Iluminação digital deve manter coerência com o cenário e a ação.", "Componha três camadas e ajuste luz para criar profundidade.", "Compare duas versões de composição e escolha a mais legível.", "Luz deve servir à narrativa e não esconder problemas de clean-up."),
            l("Edição e pós-produção", 90, "Edição organiza cortes, ritmo, som e tempo. Pós-produção integra imagem, som e efeitos para entregar a cena.", "Edite uma sequência e ajuste cortes para melhorar o ritmo.", "Adicione som simples e revise sincronização e volume.", "Revise a cena com som e imagem antes de considerar a entrega final."),
            l("Organização de arquivos e fluxo de produção", 90, "Fluxo de produção organiza etapas de produção e versões. Nomes claros, pastas e cópias de segurança evitam perda de trabalho.", "Organize arquivos de uma cena por etapa e versão.", "Crie uma convenção de nomes e registre cópias de segurança.", "Fluxo de produção claro reduz retrabalho e facilita colaboração."),
          ],
        },
      ],
      project: p("Projeto 5 — Fluxo de produção e cena finalizada", "Produzir uma cena com clean-up, rigging, composição e edição.", ["Sequência com clean-up.", "Controles de rigging simples.", "Cena composta e editada."], ["Qualidade técnica e continuidade.", "Fluxo de produção e arquivos organizada."], 900),
    },
    {
      title: "Episódio, Portfólio e Prática Profissional",
      description: "Desenvolvimento de episódio completo, revisão crítica e apresentação técnica.",
      disciplines: [
        {
          title: "Texturas, Cabelos e Acabamento",
          description: "Detalhe de superfícies, cabelo e revisão final.",
          objectives: ["Controlar textura e cabelo.", "Revisar acabamento sem perder forma."],
          activity: a("Estudo de textura e cabelo", "Desenhar texturas e cabelo com direção e volume.", ["Observe direção e agrupamento.", "Revise contraste e acabamento."], "Estudo de textura e cabelo.", 150, ["Textura descreve material.", "Cabelo preserva volume."]),
          assessment: e("Avaliação de detalhe", "Verificação de acabamento e revisão.", ["Detalhe serve à forma.", "Revisão preserva legibilidade."], 45),
        },
        {
          title: "Desenvolvimento de Episódios e Revisão",
          description: "Planejamento de episódio, iteração e análise crítica.",
          objectives: ["Planejar episódio completo.", "Revisar com critérios técnicos."],
          activity: a("Planejamento de episódio", "Desenvolver a estrutura visual de um episódio curto.", ["Defina objetivo, sequência e personagens.", "Crie storyboard e lista de técnicas necessárias."], "Planejamento de episódio com storyboard.", 180, ["Estrutura completa e coerentee.", "Técnicas relacionadas às necessidades da cena."]),
          assessment: e("Avaliação de episódio", "Verificação de planejamento e revisão.", ["Episódio com início, desenvolvimento e fim.", "Revisões documentadas."], 60),
          newLessons: [
            l("Desenvolvimento de episódios", 90, "Episódio completo combina ideia, storyboard, layout, animação, som e entrega. Cada etapa deve alimentar a seguinte.", "Construa um mapa de produção com etapas e entregáveis.", "Identifique a etapa que mais pode comprometer a qualidade final.", "Planejamento evita retrabalho e mantém coerência visual."),
            l("Revisão crítica e iteração", 90, "Revisão crítica usa critérios observáveis para melhorar a obra. Iteração significa revisar e testar alternativas.", "Aplique uma rúbrica a uma sequência e escolha duas melhorias.", "Produza uma segunda versão e compare as decisões.", "Revisão deve ser baseada em evidência visual, não apenas preferência."),
          ],
        },
        {
          title: "Projeto Final, Portfólio e Carreira",
          description: "Episódio completo, portfólio técnico e planejamento profissional.",
          objectives: ["Entregar episódio completo.", "Organizar portfólio e próximo ciclo profissional."],
          activity: a("Portfólio técnico", "Organizar amostras e documentação do processo.", ["Selecione três amostras representativas.", "Inclua processo, ferramentas e revisões."], "Portfólio com três amostras e memória de processo.", 180, ["Amostras demostram competências.", "Processo e ferramentas identificadas."]),
          assessment: e("Avaliação integradora", "Verificação da aplicação integrada das técnicas.", ["Episódio demonstra progressão da grade.", "Portfólio apresenta processo."], 60),
          newLessons: [
            l("Projeto final: episódio completo", 90, "Episódio completo integra desenho, storyboard, animação, clean-up, som e edição. A qualidade final depende de cada etapa.", "Produza um episódio curto com todas as etapas da formação.", "Registre decisões e revisões em uma memória de processo.", "Entregue uma versão revisada e organize os arquivos fonte."),
            l("Portfólio técnico e apresentação", 90, "Portfólio técnico apresenta amostras, processo, ferramentas e resultados. Ele deve facilitar avaliação das competências.", "Selecione três amostras e escreva a função de cada um no portfólio.", "Crie uma apresentação curta do seu processo.", "Mostre amplitude técnico e revisão, não apenas o resultado final."),
            l("Planejamento de carreira e software", 90, "Planejamento profissional combina prática, aprendizado de ferramentas e portfólio consistente.", "Defina uma habilidade técnica para os próximos três meses e uma rotina de prática.", "Pesquise requisitos de vagas e identifique lacunas no portfólio.", "Software muda; fundamentos de desenho e animação permanecem essenciais."),
          ],
        },
      ],
      project: p("Projeto 6 — Episódio completo e portfólio", "Desenvolver e entregar um episódio curto completo com portfólio técnico.", ["Episódio completo revisado.", "Memória de processo e arquivos organizado.", "Portfólio com três amostras."], ["Integração de todas as etapas.", "Qualidade técnica e atuação preservadas.", "Portfólio demonstra competências."], 900),
    },
  ],
  additionalQuiz: [
    {
      question: "O que spacing controla na animação?",
      options: ["A distância entre poses e, portanto, a sensação de velocidade", "Somente a cor do desenho", "O número de pontos de fuga", "A formatação do roteiro"],
      answer: 0,
      hint: "Releia a aula sobre timing e spacing.",
      lessonId: "des-m3-l6",
    },
    {
      question: "Quando deformação e alongamento deve ser usado com moderação?",
      options: ["Quando comunica elasticidade sem destruir volume e material", "Quando o objeto é sempre rígido", "Quando elimina todos os arcos", "Quando substitui a atuação"],
      answer: 0,
      hint: "Volte à disciplina de deformação e alongamento.",
      lessonId: "des-m3-l7",
    },
    {
      question: "Qual é a função do clean-up na animação?",
      options: ["Corrigir desenho e continuidade preservando a atuação", "Apagar todas as expressões", "Substituir o storyboard", "Criar perspectiva"],
      answer: 0,
      hint: "Releia a disciplina de clean-up e finalização.",
      lessonId: "des-m5-l5",
    },
    {
      question: "O que deve ser preservado ao sincronizar a fala com a boca?",
      options: ["Timing, clareza e intenção da atuação", "Somente o número de quadros", "A cor do cabelo", "A formatação do roteiro"],
      answer: 0,
      hint: "Volte à aula de sincronização labial.",
      lessonId: "des-m4-l8",
    },
  ],
};
