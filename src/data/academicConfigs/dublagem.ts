import {
  activitySpec as a,
  assessmentSpec as e,
  lessonSpec as l,
  projectSpec as p,
  type CourseConfig,
} from "../academic";

export const DUBLAGEM_ACADEMIC: CourseConfig = {
  area: "Audiovisual e Voz",
  category: "Dublagem, Locução e Produção de Áudio",
  name: "Dublagem para Cinema e Audiovisual",
  shortTitle: "Formação Técnica em Dublagem",
  title: "Dublagem para Cinema e Audiovisual: Técnica, Sincronia e Produção",
  description:
    "Formação técnica avançada em dublagem com fonética, respiração, ressonância, personagem, sincronia labial, ADR, acústica, gravação, edição e projeto profissional.",
  longDescription:
    "A formação desenvolve a relação entre voz, imagem e produção de áudio. Da análise da cena à construção de personagem, o aluno pratica sincronização labial, direção, gravação em estúdio, tratamento acústico, edição e entrega de portfólio com critérios técnicos e éticos.",
  level: "Avançado",
  objectives: [
    "Analisar cenas e construir interpretação com intenção, ritmo e subtexto.",
    "Aplicar técnicas de respiração, dicção, ressonância e controle vocal.",
    "Sincronizar fala e imagem, incluindo ADR e ajustes de tempo.",
    "Configurar gravação, acústica, ganho e qualidade de áudio.",
    "Editar, revisar e organizar portfólio com ética e direitos autorais.",
  ],
  prerequisites: [
    "Leitura e escrita em português e interesse por áudio ou cinema.",
    "Para práticas de gravação, disponibilidade de microfone, fones e software de áudio.",
    "Cuidados vocais e orientação profissional são necessários se houver dor ou rouquidão persistente.",
  ],
  competencies: [
    "Análise de cena e construção de personagem vocal.",
    "Dicção, respiração, ressonância e controle de dinâmica.",
    "Sincronia labial, ADR e trabalho dirigido.",
    "Gravação, acústica, edição e organização de portfólio.",
  ],
  completionCriteria: [
    "O projeto final deve incluir áudio, imagem de referência e memória técnica da produção.",
    "O certificado não substitui formação fonoaudiológica, direção profissional ou autorização para uso de voz de terceiros.",
  ],
  modules: [
    {
      title: "Análise da Cena e Fundamentos da Voz",
      description: "Ouvir, compreender intenção e preparar a voz para a gravação.",
      disciplines: [
        {
          title: "Fundamentos da Dublagem e da Voz",
          description: "Diferenças entre dublagem e legendagem e fundamentos vocais.",
          objectives: ["Diferenciar formatos de dublagem.", "Reconhecer respiração e articulação."],
          activity: a("Análise de uma cena", "Observar movimento, pausa e intenção antes de falar.", ["Assista sem som e depois com som.", "Registre intenção, pausa e movimento da boca."], "Ficha de análise da cena.", 90, ["Intenção identificada.", "Movimento e ritmo observados."]),
          assessment: e("Avaliação inicial", "Verificação de análise e fundamentos.", ["Cena analisada com atenção.", "Conceitos básicos preservados."], 45),
        },
        {
          title: "Fonética, Respiração e preparação de Leitura",
          description: "Articulação, apoio respiratório e rotina de aquecimento.",
          objectives: ["Aplicar exercícios de dicção.", "Controlar respiração e fraseado."],
          activity: a("Rotina vocal e dicção", "Executar uma rotina de aquecimento e leitura.", ["Pratique respiração diafragmática.", "Leia uma frase e registre clareza e tensão."], "Gravação de rotina e notas de revisão.", 120, ["Respiração controlada.", "Fala clara sem tensão."]),
          assessment: e("Avaliação vocal", "Verificação de técnica e segurança.", ["Exercícios realizados sem força.", "Dicção compreensível."], 60),
          newLessons: [
            l("Fonética e articulação aplicada", 90, "Fonética estuda os sons da fala. Em dublagem, articulação clara ajuda a compreensão mesmo quando a palavra precisa caber em pouco tempo.", "Separe uma frase em sílabas e identifique consoantes que perderá clareza.", "Grave a frase com articulação exagerada e depois natural.", "Clareza não deve virar exagero mecânico."),
            l("Respiração, apoio e controle de frase", 90, "Apoio respiratório distribui ar de forma eficiente. Frases longas exigem planejamento de inspiração e pausa sem tensão.", "Planeje inspiração e pausa em uma frase longa.", "Grave duas versões e compare fluxo e clareza.", "Não prenda a respiração para sustentar uma frase."),
          ],
        },
        {
          title: "Intenção, Timbre e Preparação de Personagem",
          description: "Subtexto, timbre e construção de leitura dirigida.",
          objectives: ["Analisar subtexto e construção de timbre.", "Preparar leitura com intenção."],
          activity: a("Leitura dirigida de uma cena", "Construir uma leitura com intenção definida.", ["Defina objetivo e relação do personagem.", "Grave duas interpretações e compare."], "Duas gravações e análise crítica.", 120, ["Intenção coerente com a cena.", "Timbre confortável e distinto."]),
          assessment: e("Avaliação de interpretação", "Verificação de intenção e personagem.", ["Leitura não é apenas volume.", "Personagem se constrói por escolhas."], 45),
          newLessons: [
            l("Análise de intenção e subtexto", 90, "Intenção é o que o personagem quer alcançar; subtexto é o que pode estar escondido na fala.", "Identifique intenção e subtexto em três frases de uma cena.", "Grave uma versão contida e outra intensa para comparar.", "Emoção exagerada pode apagar a intenção."),
            l("Timbre, tessitura e personagem", 90, "Timbre e tessitura ajudam a diferenciar vozes sem imitar caricaturas.", "Crie duas vozes a partir de pequenas mudanças de ressonância e ritmo.", "Grave um nome e uma frase para cada personagem.", "Mude uma característica por vez para preservar naturalidade."),
            l("Preparação de leitura e roda de voz", 90, "Preparação inclui análise, aquecimento e teste de volume. Roda de voz ajuda a ouvir/recurso de outros participantes.", "Faça uma roda de voz com uma frase curta.", "Registre orientações e ajuste uma segunda leitura.", "Escuta é parte da preparação, não apenas espera para falar."),
          ],
        },
      ],
      project: p("Projeto 1 — Análise vocal e cenas", "Analisar cenas e produzir gravações de preparação com notas técnicas.", ["Fichas de análise de cena.", "Rotina vocal gravada.", "Duas leituras dirigidas."], ["Intenção e técnica coerentes.", "Cuidado vocal preservado."], 720),
    },
    {
      title: "Técnica Vocal e Construção de Personagem",
      description: "Respiração, dicção, ritmo, ressonância e atuação vocal.",
      disciplines: [
        {
          title: "Respiração, Articulação e Ritmo",
          description: "Controle de ar, Clareza e organização do tempo da fala.",
          objectives: ["Controlar respiração e pausas.", "Manter dicção e ritmo."],
          activity: a("Estudo de ritmo e pausa", "Gravar o mesmo texto com dois ritmos.", ["Marque pausas e palavras importantes.", "Compare clareza e intenção."], "Duas gravações comparadas.", 120, ["Pausa tem função dramática.", "Dicção permanece clara."]),
          assessment: e("Avaliação técnica vocal", "Verificação de respiração, dicção e ritmo.", ["Fala controlada.", "Pausas coerentes com cena."], 45),
        },
        {
          title: "Ressonância, Volume e Dinâmica",
          description: "Timbre, volume e variação de dinâmica para personagem.",
          objectives: ["Controlar ressonância e volume.", "Usar dinâmica sem exagerar."],
          activity: a("Mapa de dinâmica vocal", "Gravar frases com volumes e dinâmica diferentes.", ["Defina uma faixa confortável.", "Varie volume sem forçar a garganta."], "Gravações e análise de dinâmica.", 150, ["Volume seguro e controlado.", "Dinâmica comunica intenção."]),
          assessment: e("Avaliação de dinâmica", "Verificação de controle vocal.", ["Sem tensão na garganta.", "Mudança de volume intencional."], 60),
          newLessons: [
            l("Ressonância e timbre", 90, "Ressonância altera a cor da voz. Pequenos ajustes de posição e ressonância podem construir timbre sem imitar outra pessoa.", "Grave uma frase com ressonância mais aberta e outra mais próxima.", "Compare qual timbre serve melhor ao personagem.", "Não force a garganta para produzir um timbre."),
            l("Controle de volume e dinâmica", 90, "Dinâmica é a variação de volume e intensidade. Ela deve acompanhar intenção e contexto, não apenas exagero.", "Grave uma frase em três níveis de intensidade.", "Ajuste a dinâmica para comunicar distância e relação.", "Preserve conforto vocal e clareza."),
          ],
        },
        {
          title: "Personagem, Emoção e Improvisação Dirigida",
          description: "Construção de voz, emoção e resposta a orientação.",
          objectives: ["Construir personagem coerentemente.", "Responder a notas de direção."],
          activity: a("Personagem em três variações", "Criar três versões de um mesmo texto.", ["Mude timbre, ritmo e intenção em etapas.", "Compare qual versão comunica melhor."], "Três gravações e relatório crítico.", 150, ["Variações distinguíveis.", "Naturalidade preservada."]),
          assessment: e("Avaliação de personagem", "Verificação de construção vocal.", ["Personagem não é caricatura.", "Orientação incorporada à leitura."], 60),
          newLessons: [
            l("Personagem e relação de voz", 90, "Voz de personagem deve dialogar com outras vozes. Relação de timbre, distância e ritmo cria interação.", "Grave dois personagens respondendo um ao outro.", "Observe escuta e tempo de resposta.", "Evite vozes que só se diferem por grito."),
            l("Emoção e subtexto avançado", 90, "Emoção e subtexto podem coexistir com controle. O comportamento e o contexto orientam a intensidade.", "Analise uma fala com informação escondida.", "Grave versões com emoção contida e aberta.", "A emoção deve servir à história, não substituir a fala."),
            l("Improvisação dirigida", 90, "Improvisação dirigida testa alternativas dentro de uma intenção. Ela deve respeitar o roteiro e as orientações da sessão.", "Crie duas alternativas para uma réplica sem mudar a intenção.", "Receba uma nota e grave uma nova versão.", "Improvisação não é alterar o texto sem combinar."),
          ],
        },
      ],
      project: p("Projeto 2 — Personagem e دینam", "Construir um personagem vocal e gravar variações dirigidas.", ["Análise de personagem.", "Três gravações variadas.", "Relatório de direção e revisão."], ["Voz coerente e natural.", "Dinâmica e intenção controladas."], 840),
    },
    {
      title: "Sincronia, Imagem e Direção",
      description: "Sincronia labial, ADR, escuta e trabalho com retorno.",
      disciplines: [
        {
          title: "Sincronia Labial e Tempo de Fala",
          description: "Ajuste de fala, boca e ritmo da imagem.",
          objectives: ["Sincronizar fala e movimento labial.", "Respeitar cortes e pausas."],
          activity: a("Sincronia de uma frase", "Ajustar uma frase curta à imagem.", ["Observe aberturas da boca.", "Grave e compare com a imagem."], "Gravação sincronizada e notas.", 150, ["Fala acompanha boca.", "Ritmo preserva intenção."]),
          assessment: e("Avaliação de sincronia", "Verificação de sincronia e tempo.", ["Sincronia legível.", "Corte respeitado."], 45),
        },
        {
          title: "Sincronia Avançada e ADR",
          description: "Ajustes finos, ADR e revisão com imagem.",
          objectives: ["Aplicar sincronia complexa.", "Realizar ajustes de ADR."],
          activity: a("Sessão de ADR", "Refazer uma fala para ajustar tempo e sincronia.", ["Identifique a necessidade de ADR.", "Grave uma nova tomada e revise com imagem."], "Tomada de ADR e comparação.", 180, ["Ajuste técnico coerente.", "Intenção preservada."]),
          assessment: e("Avaliação de ADR", "Verificação de ajuste e revisão.", ["Tempo e sincronia ajustados.", "Áudio limpo e inteligível."], 60),
          newLessons: [
            l("Sincronia labial avançada", 90, "Sincronia avançada envolve consoantes, vogais e transições entre palavras. Nem sempre é necessário reproduzir cada movimento.", "Analise uma cena com fala rápida e marque pontos sincronia.", "Ajuste uma frase sem atrasar o conjunto.", "Preserve naturalidade e inteligibilidade."),
            l("ADR e ajustes de tempo", 90, "ADR permite refazer fala para sincronia, clareza ou ajuste de tempo. A nova tomada deve dialogar com a edição.", "Planeje uma sessão de ADR e defina o objetivo da nova gravação.", "Revise a tomada com imagem e som.", "ADR deve resolver problema técnico sem apagar a atuação."),
          ],
        },
        {
          title: "Direção, Escuta e Cenas Complexas",
          description: "Notas de direção, interação e sincronia em cenas com múltiplas vozes.",
          objectives: ["Usar retorno de direção.", "Manter interação e sincronia em grupo."],
          activity: a("Sessão dirigida em grupo", "Gravar um diálogo com notas de direção.", ["Ouça a orientação e registre.", "Grave uma nova versão e compare."], "Diálogo dirigido e relatório de retorno.", 180, ["Orientação incorporada.", "Interação natural preservada."]),
          assessment: e("Avaliação de direção", "Verificação de escuta e sincronia.", ["Resposta à direção clara.", "Cenas complexas mantêm sincronia."], 60),
          newLessons: [
            l("Direção e notas de retorno", 90, "Notas de direção orientam intenção, ritmo e sincronia. Receber retorno exige escuta e revisão técnica.", "Registre uma nota e transformá-la em uma ação prática na próxima tomada.", "Compare duas versões e explique a mudança.", "Retorno não deve ser interpretado como crítica pessoal."),
            l("Leitura em grupo e escuta", 90, "Leitura em grupo depende de escuta, tempo e respeito ao parceiro. A fala deve responder ao que está acontecer na cena.", "Grave um diálogo e observe pausas do parceiro.", "Ajuste entrada e resposta sem antecipar a fala.", "Escuta mantém interação natural."),
            l("Sincronia em cenas complexas", 90, "Cenas com múltiplos falantes exigem prioridade de sincronia e clareza. Nem toda palavra pode ser perfeita.", "Analise uma cena com duas vozes e defina prioridades sincronia.", "Grave e revise a cena com imagem e som.", "Priorize inteligibilidade e intenção quando houver conflito técnico."),
          ],
        },
      ],
      project: p("Projeto 3 — Sincronia e direção", "Produzir uma cena sincronizada com sessão de ADR e retorno de direção.", ["Análise de sincronia.", "Gravação dirigida e ADR.", "Relatório técnico de revisão."], ["Sincronia e intenção coerentes.", "Retorno incorporada com clareza."], 840),
    },
    {
      title: "Gravação, Acústica e Tecnologia de Áudio",
      description: "Equipamentos, sala, ganho, dinâmica e qualidade técnica.",
      disciplines: [
        {
          title: "Equipamento, Ambiente e Técnica de Gravação",
          description: "Microfone, fones, ruído e controle de entrada.",
          objectives: ["Configurar equipamento básico.", "Reduzir ruído e saturação."],
          activity: a("Teste de gravação", "Fazer teste de microfone e ambiente.", ["Grave alguns segundos de silêncio.", "Verifique entrada, ruído e clareza."], "Gravação de teste e lista de verificação.", 120, ["Nível sem saturação.", "Ruído identificado."]),
          assessment: e("Avaliação técnica de gravação", "Verificação de configuração e qualidade.", ["Som limpo e inteligível.", "Configuração documentada."], 45),
        },
        {
          title: "Acústica, Ganho e Dinâmica de Áudio",
          description: "Tratamento de sala, ganho de entrada e faixa dinâmica.",
          objectives: ["Reduzir eco e controlar nível.", "Preservar dinâmica sem saturação."],
          activity: a("Mapa acústico da sala", "Analisar reflexos e configurar ganho.", ["Identifique superfícies duras.", "Ajuste ganho e grave teste."], "Mapa acústico e gravação de teste.", 150, ["Eco reduzido com materiais seguros.", "Nível dentro da faixa segura."]),
          assessment: e("Avaliação de acústica", "Verificação de sala e nível.", ["Reflexos tratados com segurança.", "Sem saturação na gravação."], 60),
          newLessons: [
            l("Acústica e tratamento de sala", 90, "Superfícies duras geram reflexos e eco. Cortinas, tapetes e painéis de tecido ajudam a controlar reflexos com segurança.", "Analise uma sala e proponha duas medidas de tratamento.", "Grave antes e depois e compare ruído e eco.", "Não use materiais inflamáveis ou bloqueie ventilação."),
            l("Ganho, amplitude dinâmica e qualidade", 90, "Ganho define o nível de entrada. Amplitude dinâmica é a diferença entre sons suaves e fortes; saturação ocorre quando o nível ultrapassa a capacidade da captura.", "Ajuste ganho para uma fala sem saturação.", "Grave passagens suaves e fortes e revise a faixa dinâmica.", "Não amplifique exageradamente um áudio com ruído."),
          ],
        },
        {
          title: "Microfones, Ruído e Fluxo de Arquivo",
          description: "Padrões polares, ruído de fundo, LUFS e organização de arquivos.",
          objectives: ["Reconhecer padrões de microfone.", "Controlar ruído e organizar arquivos."],
          activity: a("Lista de verificação técnica de áudio", "Avaliar microfone, ruído, nível e arquivos.", ["Verifique padrão polar e posição.", "Meça ruído de fundo e organize cópias de segurança."], "Lista de verificação técnica e arquivos de cópia de segurança.", 150, ["Configuração coerente.", "Cópias de segurança e nomes de arquivo claros."]),
          assessment: e("Avaliação de tecnologia", "Verificação de controle técnico e arquivo.", ["Ruído e nível avaliado.", "Fluxo de arquivo documentado."], 45),
          newLessons: [
            l("Microfones e padrões polares", 90, "Padrão polar define de onde o microfone capta som. Posição e distância influencia clareza e captura de ruído.", "Compare uma gravação com microfone próximo e distante.", "Ajuste posição e observe mudança de clareza.", "Escolha o equipamento conforme a sessão, não apenas pelo preço."),
            l("Ruído de fundo e LUFS", 90, "Ruído de fundo é o som presente na sala e no equipamento; LUFS é uma unidade de volume percebido usada para avaliar percepção de volume.", "Meça ruído de fundo em uma gravação de silêncio.", "Compare níveis de volume percebido sem exagerar amplificação.", "Qualidade começa na gravação, não apenas na edição."),
            l("Cópias de segurança e fluxo de arquivo", 90, "Fluxo de arquivo organiza originais, edições e entregas. Cópias de segurança evitam perda de trabalho.", "Organize arquivos por cena e versão.", "Crie uma cópia de segurança e registre a convenção de nomes.", "Revise o arquivo final com imagem antes da entrega."),
          ],
        },
      ],
      project: p("Projeto 4 — Estúdio e qualidade técnica", "Configurar uma sessão de gravação e documentar qualidade técnica.", ["Teste de microfone e sala.", "Gravação sem saturação.", "Lista de verificação de áudio e cópias de segurança."], ["Qualidade técnica coerente.", "Ruído, ganho e arquivos controlados."], 840),
    },
    {
      title: "Diálogo, Edição e Portfólio",
      description: "Interação, edição de fala, revisão e apresentação profissional.",
      disciplines: [
        {
          title: "Monólogo, Diálogo e Personagens",
          description: "Prática de interação e construção de vozes.",
          objectives: ["Praticar escuta e resposta.", "Diferenciar personagens."],
          activity: a("Exercício de diálogo", "Gravar dois personagens em interação.", ["Ouça antes de responder.", "Mantenha intenção de cada voz."], "Diálogo gravado e análise.", 150, ["Interação natural.", "Vozes distinguíveis sem caricatura."]),
          assessment: e("Avaliação de diálogo", "Verificação de escuta e personagem.", ["Resposta respeitada.", "Intenção preservada."], 45),
        },
        {
          title: "Edição de Fala e Revisão com Imagem",
          description: "Remoção de ruídos, ajustes de volume e sincronia final.",
          objectives: ["Editar fala sem artifícios excessivos.", "Revisar áudio com imagem."],
          activity: a("Edição de uma cena", "Editar uma gravação e revisar com imagem.", ["Remova ruídos indesejados e ajuste pausas.", "Iguale volume e revise sincronia."], "Áudio editado e lista de verificação de revisão.", 180, ["Edição preserva naturalidade.", "Sincronia e volume revisados."]),
          assessment: e("Avaliação de edição", "Verificação de qualidade e naturalidade.", ["Áudio limpo sem artifício excessivo.", "Revisão com imagem documentada."], 60),
          newLessons: [
            l("Edição de fala e remoção de ruídos", 90, "Edição remove pausas e ruídos indesejados sem criar uma voz artificial. Corte deve respeitar respiração e intenção.", "Edite uma gravação e compare antes e depois.", "Ajuste pausas sem eliminar respiração natural.", "Não use redução de ruído para esconder uma gravação ruim."),
            l("Mixagem e revisão com imagem", 90, "Mixagem ajusta volume, equalização e espacialidade. Revisão com imagem verifica sincronia e inteligibilidade.", "Ajuste volume de uma cena e revise com imagem.", "Compare duas versões e escolha a mais clara.", "Mixagem deve servir à fala e à cena."),
          ],
        },
        {
          title: "Portfólio, Direção e Ética",
          description: "Amostras, retorno de sessão, direitos e créditos.",
          objectives: ["Organizar amostras técnicas.", "Aplicar ética e direitos autorais."],
          activity: a("Portfólio de dublagem", "Selecionar amostras e documentar processo.", ["Escolha amostras de monólogo, diálogo e sincronia.", "Registre autorizações e créditos."], "Portfólio com três amostras e ficha técnica.", 180, ["Amostras representativas da técnica.", "Autorizações e créditos preservados."]),
          assessment: e("Avaliação profissional", "Verificação de portfólio e ética.", ["Material autorizado.", "Créditos e processo organizados."], 60),
          newLessons: [
            l("Portfólio técnico", 90, "Portfólio técnico reúne amostras curtas de diferentes personagens e estilos. Clareza e organização importam mais que quantidade.", "Selecione três amostras e escreva objetivo técnico de cada uma.", "Organize arquivos e ficha técnica.", "Compartilhe apenas materiais autorizados."),
            l("Direção de sessão e retorno", 90, "Direção de sessão combina escuta, orientação e revisão. Retorno deve ser transformado em ajuste concreto.", "Simule uma direção e registre três orientações.", "Aplique as orientações em uma nova tomada.", "Comunicação clara melhora a sessão e preserva a intenção."),
            l("Ética, direitos e créditos", 90, "Dublagem envolve imagem, texto, música e voz. Autorizações, contratos e créditos devem ser respeitados.", "Analise uma situação fictícia de compartilhamento e identifique cuidados.", "Crie uma lista de verificação de direitos e créditos.", "Em dúvida, pergunte antes de compartilhar ou entregar material."),
          ],
        },
      ],
      project: p("Projeto 5 — Diálogo, edição e portfólio", "Produzir um diálogo editado e organizar um portfólio técnico.", ["Diálogo gravado e editado.", "Revisão com imagem.", "Portfólio com três amostras."], ["Áudio natural e sincronizado.", "Portfólio autorizado e organizado."], 900),
    },
    {
      title: "Projeto Integrador e Profissionalismo",
      description: "Revisão, cuidado vocal, projeto completo e desenvolvimento profissional.",
      disciplines: [
        {
          title: "Revisão, Cuidado Vocal e Ética",
          description: "Escuta final, saúde da voz e responsabilidade profissional.",
          objectives: ["Revisar gravações com critérios técnicos.", "Proteger voz e direitos."],
          activity: a("Lista de verificação de escuta final", "Revisar uma gravação completa.", ["Verifique estalos, ruído, sincronia e emoção.", "Registre cuidados vocais e éticos."], "Lista de verificação de escuta e revisão.", 120, ["Revisão completa documentada.", "Cuidado vocal e ética preservados."]),
          assessment: e("Avaliação de revisão", "Verificação de escuta e responsabilidade.", ["Detalhes técnicos identificados.", "Limites vocais respeitados."], 45),
        },
        {
          title: "Projeto de Dublagem Completa",
          description: "Desenvolvimento, gravação, edição e revisão de uma cena completa.",
          objectives: ["Integrar técnica e interpretação.", "Produzir uma cena completa."],
          activity: a("Produção de uma cena completa", "Executar todas as etapas de uma dublagem.", ["Analise a cena e prepare o texto.", "Grave, edite e revise com imagem."], "Cena completa e memória de processo.", 180, ["Todas as etapas documentadas.", "Qualidade técnica e atuação preservadas."]),
          assessment: e("Avaliação de projeto", "Verificação da integração das competências.", ["Projeto completo e coerente.", "Revisão e processo documentados."], 60),
          newLessons: [
            l("Projeto de dublagem completa", 90, "Projeto completo integra análise, interpretação, gravação, edição e revisão. Cada etapa produz evidência para a seguinte.", "Construa um plano de produção para uma cena curta.", "Registre decisões técnicas e de interpretação.", "Não pule a revisão final com imagem."),
            l("Análise crítica e revisão", 90, "Análise crítica usa critérios observáveis para melhorar a gravação. Revisão envolve comparar versões e identificar melhorias.", "Aplique uma rúbrica à sua cena e escolha duas melhorias.", "Grave uma nova versão e compare.", "Revisão deve ser baseada em evidência, não apenas gosto."),
          ],
        },
        {
          title: "Carreira, Portfólio e Avaliação Integradora",
          description: "Planejamento profissional, apresentação e avaliação final.",
          objectives: ["Planejar desenvolvimento profissional.", "Organizar portfólio e próximos passos."],
          activity: a("Plano de desenvolvimento profissional", "Definir objetivos e rotina de prática.", ["Defina uma habilidade técnica para desenvolver.", "Crie uma rotina semanal de estudo e gravação."], "Plano de carreira e portfólio atualizado.", 180, ["Objetivo claro e mensurável.", "Rotina de prática documentada."]),
          assessment: e("Avaliação integradora", "Verificação da aplicação integrada dos conhecimentos.", ["Projeto demonstra progressão da grade.", "Próximos passos planejados."], 60),
          newLessons: [
            l("Planejamento de carreira", 90, "Carreira em dublagem combina técnica, relacionamento profissional e atualização constante.", "Defina três objetivos profissionais e uma rotina de desenvolvimento.", "Identifique lacunas no seu portfólio.", "Planejamento deve ser realista e contínuo."),
            l("Portfólio e apresentação", 90, "Portfólio profissional organiza amostras, ficha técnica e contatos autorizados.", "Selecione amostras e escreva uma apresentação curta.", "Revise créditos, autorizações e arquivos.", "Mostre sua melhor versão técnica atual."),
            l("Avaliação integradora e próximos passos", 90, "Avaliação integradora verifica se o aluno aplicou conteúdo, prática e critérios de segurança e ética.", "Aplique a rúbrica final ao projeto e registre pendências.", "Defina próximos passos de revisão e atualização.", "O certificado atesta conclusão acadêmica, não experiência profissional."),
          ],
        },
      ],
      project: p("Projeto 6 — Dublagem completa e portfólio", "Entregar uma dublagem completa revisada e um portfólio técnico.", ["Cena completa com áudio e imagem.", "Memória técnica e revisão.", "Portfólio e plano de desenvolvimento."], ["Integração de técnica e atuação.", "Qualidade, ética e organização preservadas."], 900),
    },
  ],
  additionalQuiz: [
    {
      question: "O que a respiração diafragmática ajuda a controlar?",
      options: ["O uso do ar e a estabilidade da fala", "Somente a cor do microfone", "A edição de imagem", "O número de personagens"],
      answer: 0,
      hint: "Releia a aula sobre respiração e apoio.",
      lessonId: "dub-m1-l6",
    },
    {
      question: "Para que serve o ADR?",
      options: ["Refazer fala para ajustar sincronia, tempo ou clareza", "Substituir toda a atuação", "Aumentar o eco da sala", "Eliminar a necessidade de edição"],
      answer: 0,
      hint: "Volte à disciplina de sincronia avançada e ADR.",
      lessonId: "dub-m3-l6",
    },
    {
      question: "O que acontece quando o ganho de entrada satura?",
      options: ["O áudio pode clipar e perder qualidade", "O microfone muda de padrão polar", "A fala fica automaticamente mais natural", "A cópia de segurança é criada"],
      answer: 0,
      hint: "Releia a aula sobre ganho e amplitude dinâmica.",
      lessonId: "dub-m4-l6",
    },
    {
      question: "Por que o portfólio deve incluir autorizações e créditos?",
      options: ["Porque imagem, texto, música e voz envolvem direitos", "Porque o arquivo fica maior", "Porque elimina a necessidade de edição", "Porque substitui a direção"],
      answer: 0,
      hint: "Releia a disciplina de ética, direitos e créditos.",
      lessonId: "dub-m5-l9",
    },
  ],
};
