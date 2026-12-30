export type Block =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; author?: string }
  | { type: "tip"; text: string }
  | { type: "example"; title: string; lines: string[] };

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  blocks: Block[];
}

export interface Module {
  id: string;
  number: number;
  title: string;
  description: string;
  lessons: Lesson[];
}

export const COURSE = {
  name: "RoteiroPro",
  title: "Formação em Roteiro para Cinema e Audiovisual",
  workload: "20 horas",
  totalLessons: 17,
};

export const MODULES: Module[] = [
  {
    id: "m1",
    number: 1,
    title: "Fundamentos do Roteiro",
    description: "O que é um roteiro, os formatos do mercado e a rotina de quem vive de escrever histórias.",
    lessons: [
      {
        id: "m1-l1",
        title: "O que é um roteiro?",
        minutes: 8,
        blocks: [
          { type: "p", text: "Um roteiro é o documento que transforma uma ideia em um filme. É a planta arquitetônica da obra: antes de existir câmera, ator ou cenário, a história já precisa estar escrita — cena por cena, fala por fala. Todo filme que você já viu começou como um texto." },
          { type: "h", text: "O roteiro como planta arquitetônica" },
          { type: "p", text: "Ninguém constrói uma casa sem planta. Da mesma forma, nenhuma produção séria começa a filmar sem um roteiro aprovado. O roteiro define onde a câmera estará, o que os personagens fazem, o que dizem e como cada cena se conecta à seguinte. Ele é o único elemento da produção que está presente do primeiro dia ao último." },
          { type: "h", text: "O que um roteiro contém" },
          { type: "list", items: [
            "A estrutura da história, dividida em cenas numeradas;",
            "As ações dos personagens, descritas de forma visual;",
            "Os diálogos, com a voz de cada personagem;",
            "Indicações de lugar, tempo e transições entre cenas;",
            "O ritmo: quando acelerar, quando respirar, quando explodir.",
          ] },
          { type: "quote", text: "Escrever é reescrever.", author: "Ernest Hemingway (atribuído)" },
          { type: "p", text: "A frase resume a profissão: o roteiro profissional não nasce pronto. Ele é lapidado em dezenas de versões até que cada página funcione. Entender isso desde o início é o primeiro passo para escrever como profissional — e não como amador que espera pela inspiração." },
          { type: "tip", text: "Antes de escrever o seu primeiro roteiro, leia pelo menos cinco roteiros de filmes que você ama. Eles estão disponíveis em sites de roteiros premiados e são a melhor escola que existe." },
        ],
      },
      {
        id: "m1-l2",
        title: "Formatos: cinema, TV e streaming",
        minutes: 10,
        blocks: [
          { type: "p", text: "Nem todo roteiro é um longa-metragem. Cada formato tem suas próprias regras de estrutura, duração e ritmo — e o roteirista profissional sabe escrever para todos eles." },
          { type: "h", text: "Os principais formatos" },
          { type: "list", items: [
            "Longa-metragem: 90 a 120 páginas, uma história completa com começo, meio e fim;",
            "Curta-metragem: 5 a 20 páginas, uma única ideia explorada em profundidade;",
            "Série: um episódio-piloto que apresenta o mundo e os personagens, seguido de episódios que avançam a trama;",
            "Novela e dramaturgia diária: arcos longos com ganchos a cada capítulo;",
            "Websérie e conteúdo para streaming: episódios curtos, linguagem direta e ritmo ágil;",
            "Teatro e ópera: o texto é a obra final, sem a mediação da câmera.",
          ] },
          { type: "h", text: "Por que o formato importa" },
          { type: "p", text: "Um curta não é um longa menor: é uma história diferente, com um único momento de virada. Uma série não é um filme picado: cada episódio precisa funcionar sozinho e, ao mesmo tempo, servir ao arco maior. Quem domina os formatos consegue adaptar a mesma história para qualquer tela." },
          { type: "tip", text: "Comece pelo curta-metragem. Ele é o melhor treinamento: obriga você a contar uma história completa em poucas páginas, sem espaço para enrolação." },
        ],
      },
      {
        id: "m1-l3",
        title: "A rotina do roteirista profissional",
        minutes: 8,
        blocks: [
          { type: "p", text: "Roteiro não é hobby de fim de semana: é trabalho. Profissionais tratam a escrita como um ofício, com horários, metas e disciplina — mesmo nos dias em que a inspiração não aparece." },
          { type: "h", text: "O processo em cinco fases" },
          { type: "list", items: [
            "Ideia: o ponto de partida — uma imagem, um conflito, uma pergunta;",
            "Logline: a história resumida em uma ou duas frases;",
            "Tratamento: um texto corrido de 3 a 10 páginas contando a história inteira;",
            "Escaleta: a história dividida em cenas, uma linha por cena;",
            "Roteiro: a escrita das cenas, diálogos e ações, já formatada.",
          ] },
          { type: "h", text: "Hábitos que fazem diferença" },
          { type: "list", items: [
            "Escrever todos os dias, mesmo que seja uma página;",
            "Definir meta de páginas ou de tempo, não de 'inspiração';",
            "Pesquisar antes de escrever: contexto, profissões, lugares;",
            "Assistir filmes com atenção técnica, não só como espectador;",
            "Ler roteiros, livros e notícias para alimentar o repertório.",
          ] },
          { type: "tip", text: "Trate a escrita como um emprego: horário fixo, local fixo e meta diária. A inspiração costuma aparecer depois que você senta para trabalhar — raramente antes." },
        ],
      },
    ],
  },
  {
    id: "m2",
    number: 2,
    title: "Estrutura Narrativa",
    description: "Os modelos que sustentam as histórias: três atos, a Jornada do Herói e os beats profissionais.",
    lessons: [
      {
        id: "m2-l1",
        title: "Os três atos",
        minutes: 10,
        blocks: [
          { type: "p", text: "A estrutura de três atos é a espinha dorsal de quase toda história já contada — do mito grego ao blockbuster. Ela divide a narrativa em apresentação, confrontação e resolução, e funciona porque espelha a forma como nossa mente processa mudanças." },
          { type: "h", text: "Ato 1 — Apresentação (cerca de 25%)" },
          { type: "p", text: "Vemos o mundo normal do protagonista, sua rotina, seus problemas e o que ele quer. No fim do ato, um evento decisivo — o incidente incitador — quebra o status quo e empurra o personagem para uma jornada da qual não há volta." },
          { type: "h", text: "Ato 2 — Confrontação (cerca de 50%)" },
          { type: "p", text: "O protagonista tenta resolver o problema, mas cada tentativa gera complicações maiores. No ponto médio, uma revelação ou derrota muda tudo. No fim do ato, o personagem chega ao ponto mais baixo: tudo parece perdido." },
          { type: "h", text: "Ato 3 — Resolução (cerca de 25%)" },
          { type: "p", text: "Armado com o que aprendeu, o protagonista enfrenta o confronto final. O clímax resolve a questão central da história — e o desfecho mostra quem ele se tornou depois de tudo." },
          { type: "tip", text: "Se você não sabe o que acontece no Ato 2, ainda não tem uma história — tem apenas um começo e um fim. O meio é onde a história realmente vive." },
        ],
      },
      {
        id: "m2-l2",
        title: "A Jornada do Herói",
        minutes: 12,
        blocks: [
          { type: "p", text: "O mitólogo Joseph Campbell identificou um padrão comum em mitos de todo o mundo. O roteirista Christopher Vogler adaptou esse padrão para o cinema, e ele se tornou o mapa mais usado da indústria — de Star Wars a O Rei Leão." },
          { type: "h", text: "As 12 etapas" },
          { type: "list", items: [
            "Mundo Comum: a vida normal do herói;",
            "Chamado à Aventura: algo o tira da rotina;",
            "Recusa do Chamado: medo e resistência;",
            "Encontro com o Mentor: quem ensina e prepara;",
            "Travessia do Limiar: a decisão de ir;",
            "Provas, Aliados e Inimigos: o novo mundo;",
            "Aproximação: a preparação para o desafio final;",
            "O Calvário: a morte simbólica do herói antigo;",
            "A Recompensa: o prêmio — que pode ser uma armadilha;",
            "O Caminho de Volta: a fuga com o que foi conquistado;",
            "A Ressurreição: o confronto final, transformado;",
            "O Retorno com o Elixir: o herói volta e compartilha o aprendizado.",
          ] },
          { type: "tip", text: "Use a Jornada como mapa, não como camisa de força. Muitas histórias pulam etapas ou as misturam — o importante é a transformação do personagem, não a checklist." },
        ],
      },
      {
        id: "m2-l3",
        title: "Os 15 beats de Save the Cat",
        minutes: 10,
        blocks: [
          { type: "p", text: "No livro Save the Cat!, o roteirista Blake Snyder destrinchou a estrutura de filmes de sucesso em 15 momentos-chave — os beats. É a ferramenta mais prática para planejar um roteiro antes de escrever a primeira cena." },
          { type: "h", text: "Os beats essenciais" },
          { type: "list", items: [
            "Imagem de Abertura: a primeira cena resume o tema do filme;",
            "Tema Declarado: alguém diz, sem perceber, a lição da história;",
            "Setup: a vida do protagonista antes da mudança;",
            "Catalisador: o evento que muda tudo;",
            "Debate: o personagem resiste à mudança;",
            "Entrada no Ato 2: a decisão de agir;",
            "História B: o relacionamento que carrega o tema;",
            "Diversão e Jogos: a promessa do filme — as cenas que o público espera;",
            "Ponto Médio: vitória falsa ou derrota falsa;",
            "Inimigos se Aproximam: as complicações crescem;",
            "Tudo Está Perdido: o ponto mais baixo;",
            "Noite Escura da Alma: a reflexão antes da virada;",
            "Entrada no Ato 3: a nova decisão, agora informada;",
            "Finale: o confronto final;",
            "Imagem Final: o espelho da abertura, transformado.",
          ] },
          { type: "tip", text: "Antes de escrever, marque os 15 beats na sua escaleta. Se um beat estiver vazio, é sinal de que a história ainda tem um buraco — melhor descobrir isso no papel do que na página 80." },
        ],
      },
      {
        id: "m2-l4",
        title: "Estruturas alternativas",
        minutes: 8,
        blocks: [
          { type: "p", text: "Nem toda história é linear, e nem todo público quer o caminho clássico. Dominar estruturas alternativas é o que separa o roteirista competente do autor com voz própria." },
          { type: "list", items: [
            "Narrativa não-linear: a história é contada fora de ordem (Pulp Fiction, Amnésia);",
            "Episódica: vários pequenos arcos que se somam a um tema (Magnolia, Short Cuts);",
            "História emoldurada: uma narrativa dentro de outra (A Princesa Prometida);",
            "Antologia: histórias independentes ligadas por um fio comum;",
            "Ciclo: o fim retorna ao começo, mas o personagem mudou (Feitiço do Tempo).",
          ] },
          { type: "h", text: "Quando quebrar as regras" },
          { type: "p", text: "A regra só pode ser quebrada por quem a domina. Estruturas alternativas funcionam quando servem ao tema — por exemplo, uma história sobre memória contada de forma fragmentada. Se a forma não diz nada sobre o conteúdo, é apenas confusão." },
          { type: "tip", text: "Estude um filme não-linear por semana e anote em que momento a cronologia muda — e por que. Você vai perceber que cada salto tem uma função emocional." },
        ],
      },
    ],
  },
  {
    id: "m3",
    number: 3,
    title: "Personagens",
    description: "Crie personagens que o público ama, odeia e nunca esquece.",
    lessons: [
      {
        id: "m3-l1",
        title: "Desejo x Necessidade",
        minutes: 10,
        blocks: [
          { type: "p", text: "Todo personagem memorável vive uma tensão central: o que ele quer e o que ele realmente precisa. Essa tensão é o motor de qualquer história — é ela que gera conflito, escolhas e transformação." },
          { type: "h", text: "O desejo (want)" },
          { type: "p", text: "É o objetivo consciente do personagem: o que ele acredita que vai resolver sua vida. Vencer a corrida, reconquistar o amor, provar que está certo. O desejo move a trama e dá ao público uma meta clara para acompanhar." },
          { type: "h", text: "A necessidade (need)" },
          { type: "p", text: "É a verdade que o personagem ainda não consegue enxergar: aprender a confiar, aceitar uma perda, pedir ajuda, perdoar. A necessidade é o tema da história — e só pode ser alcançada quando o personagem abandona o desejo ou o redefine." },
          { type: "list", items: [
            "Exemplo clássico: o personagem quer vencer (desejo), mas precisa aprender a perder com dignidade (necessidade);",
            "Pergunte: 'O que este personagem faria se não tivesse medo?' — aí mora o desejo;",
            "Pergunte: 'O que este personagem nunca admitiria sobre si?' — aí mora a necessidade.",
          ] },
          { type: "tip", text: "Escreva uma frase para cada personagem: 'Ele quer X, mas precisa aprender Y.' Se você não consegue completar a frase, o personagem ainda não está pronto." },
        ],
      },
      {
        id: "m3-l2",
        title: "Arco de personagem",
        minutes: 10,
        blocks: [
          { type: "p", text: "Arco é a transformação do personagem ao longo da história. Um personagem sem arco é um figurante com falas: ele está na história, mas não muda por causa dela." },
          { type: "list", items: [
            "Arco positivo: o personagem supera uma crença falsa e se torna melhor (a maioria dos protagonistas);",
            "Arco negativo: o personagem cede à crença falsa e se destrói (anti-heróis trágicos);",
            "Arco plano: o personagem não muda — o mundo ao redor dele muda por causa de sua convicção (heróis inspiradores).",
          ] },
          { type: "h", text: "Como construir a transformação" },
          { type: "list", items: [
            "Ferida: algo no passado criou a crença falsa;",
            "Crença falsa: 'Eu não sou digno de amor', 'Só os fortes sobrevivem';",
            "Confrontos: a história testa essa crença repetidamente;",
            "Escolha: no clímax, o personagem decide entre a crença antiga e a nova verdade.",
          ] },
          { type: "tip", text: "O clímax de um filme é, quase sempre, uma escolha moral do protagonista. Se a sua cena final não exige uma escolha difícil, o arco não está funcionando." },
        ],
      },
      {
        id: "m3-l3",
        title: "Protagonista e antagonista",
        minutes: 8,
        blocks: [
          { type: "p", text: "O protagonista é quem toma as decisões que movem a história. O antagonista é a força que resiste a essas decisões. Sem um antagonista forte, não há história — apenas um personagem passeando por obstáculos sem graça." },
          { type: "h", text: "O antagonista não precisa ser um vilão" },
          { type: "p", text: "O antagonista pode ser uma pessoa, uma instituição, a natureza, o tempo ou o próprio personagem. O que importa é que ele represente a crença falsa do protagonista: enquanto o herói acredita que precisa controlar tudo, o antagonista é o caos que ele não controla." },
          { type: "list", items: [
            "Antagonista forte tem um objetivo claro — não é mal por maldade;",
            "Ele deve ser capaz de vencer: o protagonista precisa de um motivo real para temê-lo;",
            "Ele revela o que o protagonista nega em si — são espelhos um do outro.",
          ] },
          { type: "tip", text: "Escreva a história do ponto de vista do antagonista por uma página. Se ele tiver uma lógica convincente, você tem um conflito de verdade — não um herói contra um boneco de papel." },
        ],
      },
    ],
  },
  {
    id: "m4",
    number: 4,
    title: "Diálogo e Cena",
    description: "Palavras que soam verdadeiras e cenas que prendem o público até o último segundo.",
    lessons: [
      {
        id: "m4-l1",
        title: "Diálogo natural e subtexto",
        minutes: 10,
        blocks: [
          { type: "p", text: "Na vida real, as pessoas raramente dizem exatamente o que sentem. No cinema, é igual: o melhor diálogo é aquele em que o público percebe o que não está sendo dito. Isso se chama subtexto." },
          { type: "h", text: "O que se diz x o que se quer dizer" },
          { type: "p", text: "Quando um personagem diz 'está tudo bem' com as mãos tremendo, o público entende que nada está bem. O subtexto nasce da diferença entre a fala e a intenção — e é onde mora a verdade emocional da cena." },
          { type: "example", title: "Diálogo sem subtexto (fraco)", lines: [
            "MARIA",
            "Estou muito triste porque você vai embora.",
            "",
            "JOÃO",
            "Eu também estou triste. Vou sentir sua falta.",
          ] },
          { type: "example", title: "O mesmo momento, com subtexto (forte)", lines: [
            "MARIA",
            "(empurrando a mala dele para a porta)",
            "Não esquece de ligar quando chegar.",
            "",
            "JOÃO",
            "Ligo. (pausa) Você vai ficar bem?",
            "",
            "MARIA",
            "Sempre fico.",
          ] },
          { type: "tip", text: "Leia seus diálogos em voz alta. Se soar como um texto de escola, reescreva. Pessoas reais interrompem, desviam, repetem e calam — e é nos silêncios que o subtexto aparece." },
        ],
      },
      {
        id: "m4-l2",
        title: "Cenas que funcionam",
        minutes: 10,
        blocks: [
          { type: "p", text: "Uma cena boa tem quatro elementos: um personagem com um objetivo, algo que resiste a esse objetivo, uma virada no final e uma saída que empurra a história adiante." },
          { type: "list", items: [
            "Objetivo: o que o personagem quer nesta cena, agora;",
            "Conflito: quem ou o que resiste a esse objetivo;",
            "Virada (turn): algo muda até o fim da cena — uma revelação, uma decisão, um sentimento;",
            "Saída: a cena termina de um jeito que exige a próxima cena.",
          ] },
          { type: "h", text: "A virada é obrigatória" },
          { type: "p", text: "Se a cena termina exatamente como começou, ela não deveria existir. A virada pode ser pequena — um olhar que muda de significado, uma frase que revela um segredo — mas algo precisa mudar. É a virada que faz o público querer continuar assistindo." },
          { type: "tip", text: "Para cada cena da escaleta, escreva: 'No começo, X. No fim, Y.' Se X e Y forem iguais, corte a cena ou encontre a virada que falta." },
        ],
      },
      {
        id: "m4-l3",
        title: "Show, don't tell",
        minutes: 8,
        blocks: [
          { type: "p", text: "'Show, don't tell' — mostre, não conte — é a regra de ouro da escrita para tela. O cinema é uma linguagem de imagens: tudo que pode ser visto ou ouvido não deve ser explicado em texto." },
          { type: "example", title: "Contando (fraco)", lines: [
            "Ele estava nervoso e com medo de fracassar.",
          ] },
          { type: "example", title: "Mostrando (forte)", lines: [
            "Ele ensaia a apresentação pela terceira vez. A mão treme.",
            "Apaga o slide. Reescreve. Apaga de novo.",
            "O relógio marca 3h12 da manhã.",
          ] },
          { type: "list", items: [
            "Use verbos de ação: ele apaga, reescreve, esconde, foge — não 'ele sente';",
            "Detalhes visuais contam o estado emocional sem nomear a emoção;",
            "Comportamento revela caráter: o que o personagem faz vale mais que o que ele diz ser.",
          ] },
          { type: "tip", text: "Faça uma revisão só para caçar palavras de emoção: triste, feliz, nervoso, com raiva. Para cada uma, pergunte: 'Como isso aparece na tela?' Se não aparecer, mostre." },
        ],
      },
    ],
  },
  {
    id: "m5",
    number: 5,
    title: "Formatação Profissional",
    description: "O padrão Hollywood: a linguagem visual que diretores, produtores e atores esperam ler.",
    lessons: [
      {
        id: "m5-l1",
        title: "O padrão Hollywood",
        minutes: 10,
        blocks: [
          { type: "p", text: "Um roteiro profissional segue um padrão de formatação universal, criado para que qualquer pessoa da equipe — diretor, ator, figurinista — encontre a informação de que precisa na mesma página, no mesmo lugar." },
          { type: "list", items: [
            "Fonte Courier (ou equivalente) tamanho 12 — cada página corresponde a cerca de 1 minuto de filme;",
            "Papel A4 ou Letter, com margens padronizadas;",
            "Numeração de páginas no canto superior direito;",
            "Cada elemento (cena, ação, personagem, diálogo) tem uma posição fixa na página.",
          ] },
          { type: "h", text: "Ferramentas" },
          { type: "p", text: "Softwares como Final Draft e Highland formatam automaticamente. Opções gratuitas incluem o WriterSolo e modelos do Google Docs. A ferramenta não importa — o padrão, sim: um roteiro fora do padrão sinaliza amadorismo antes mesmo da primeira cena ser lida." },
          { type: "tip", text: "Nunca envie um roteiro em Word sem formatação. Use um software de roteiro desde o primeiro rascunho — ele cuida da formatação enquanto você cuida da história." },
        ],
      },
      {
        id: "m5-l2",
        title: "Anatomia de uma página",
        minutes: 10,
        blocks: [
          { type: "p", text: "Cada página de roteiro é composta por elementos com função específica. Dominá-los é como aprender as notas musicais: depois disso, você escreve com fluidez." },
          { type: "list", items: [
            "Slugline (cabeçalho de cena): INT./EXT. + LOCAL + MOMENTO — ex.: INT. COZINHA — NOITE;",
            "Ação: o que acontece na tela, no presente, em parágrafos curtos;",
            "Personagem: o nome, em maiúsculas, centralizado;",
            "Diálogo: a fala, em coluna estreita no centro da página;",
            "Parenthetical: indicação de tom ou ação, entre parênteses — ex.: (sussurrando);",
            "Transição: como uma cena leva à outra — CORTE PARA:, FADE OUT.",
          ] },
          { type: "example", title: "Página de roteiro — estrutura", lines: [
            "INT. APARTAMENTO DE MARIA — NOITE",
            "",
            "Maria, 34, entra com duas sacolas de mercado. Larga tudo",
            "na mesa. O telefone vibra. Ela ignora.",
            "",
            "                MARIA",
            "        (para si mesma)",
            "        Só mais um dia.",
            "",
            "Ela olha para a porta. Bate. Três batidas secas.",
            "",
            "CORTE PARA:",
          ] },
          { type: "tip", text: "Descreva apenas o que pode ser visto ou ouvido. Nada de 'ele percebe que...' ou 'ela sente que...' — a câmera não filma pensamentos." },
        ],
      },
      {
        id: "m5-l3",
        title: "Exemplo comentado e erros comuns",
        minutes: 12,
        blocks: [
          { type: "p", text: "Vamos ler uma página completa, elemento por elemento, e depois mapear os erros de formatação que mais denunciam um roteiro amador." },
          { type: "example", title: "Página comentada", lines: [
            "EXT. ESTAÇÃO DE TREM — AMANHECER        ← slugline: exterior, local, momento",
            "",
            "A plataforma está vazia. Uma mulher de casaco vermelho",
            "espera sozinha, segurando uma mala antiga.          ← ação: só o visível",
            "",
            "                ANA (30)                            ← personagem: nome + idade na 1ª aparição",
            "        (olhando para os trilhos)",
            "        Ele disse que viria.                       ← diálogo + parenthetical",
            "",
            "Um trem surge ao longe. Ana se levanta.               ← ação que avança a cena",
            "",
            "FADE OUT.                                          ← transição",
          ] },
          { type: "h", text: "Erros comuns de formatação" },
          { type: "list", items: [
            "Escrever diálogos longos demais — falas de mais de 4 linhas raramente funcionam;",
            "Descrever câmera ('close-up em...', 'a câmera gira...') — isso é trabalho do diretor;",
            "Usar adjetivos de emoção em vez de ação ('ele está triste');",
            "Sluglines incompletas ou inconsistentes;",
            "Páginas com parágrafos de ação gigantes — quebre em blocos de 1 a 4 linhas.",
          ] },
          { type: "tip", text: "Imprima uma página do seu roteiro e leia como se fosse de outra pessoa. Erros de formatação saltam aos olhos quando você não está mais 'dentro' do texto." },
        ],
      },
    ],
  },
  {
    id: "m6",
    number: 6,
    title: "Carreira e Mercado",
    description: "Revisão, pitch e os primeiros passos para transformar o roteiro em profissão.",
    lessons: [
      {
        id: "m6-l1",
        title: "Revisão e retorno",
        minutes: 8,
        blocks: [
          { type: "p", text: "O primeiro rascunho é apenas o começo. Roteiros profissionais passam por dezenas de versões — e cada versão nasce de uma leitura fria, de um retorno honesto ou de uma percepção nova." },
          { type: "list", items: [
            "Descanse: deixe o roteiro 'esfriar' por uma ou duas semanas antes de revisar;",
            "Leia em voz alta: o ouvido encontra o que o olho perdoa;",
            "Busque leitores beta: pessoas que leem e dizem onde a história trava;",
            "Revise por camadas: primeiro a estrutura, depois as cenas, depois os diálogos, por último a formatação;",
            "Anote problemas, não soluções — e resolva um por vez.",
          ] },
          { type: "tip", text: "A pergunta mais útil de um retorno não é 'você gostou?', e sim: 'em que momento você parou de se importar?' A resposta aponta exatamente onde a história precisa de trabalho." },
        ],
      },
      {
        id: "m6-l2",
        title: "Sinopse e pitch",
        minutes: 10,
        blocks: [
          { type: "p", text: "Um roteiro perfeito que ninguém lê não vira filme. Produtores decidem o que ler com base em duas ferramentas: a logline e a sinopse — e, às vezes, em um pitch de poucos minutos." },
          { type: "h", text: "Logline" },
          { type: "p", text: "Uma ou duas frases que vendem a história: protagonista + objetivo + obstáculo + tom. Exemplo: 'Um pianista cego descobre que pode ouvir os pensamentos das pessoas — e precisa decidir se usa esse dom para salvar a irmã ou para enriquecer.'" },
          { type: "h", text: "Sinopse" },
          { type: "p", text: "Um texto de uma página, no presente, contando a história do início ao fim — incluindo o desfecho. A sinopse não é um teaser: é a prova de que a história funciona do começo ao fim." },
          { type: "list", items: [
            "Comece pelo protagonista e seu mundo;",
            "Mostre o incidente que muda tudo;",
            "Descreva as complicações e o confronto final;",
            "Termine com o que muda no personagem — o tema da história.",
          ] },
          { type: "tip", text: "Se você não consegue escrever a sinopse, a história ainda não está pronta. A sinopse é o teste de fogo: ela revela buracos que o roteiro disfarça." },
        ],
      },
      {
        id: "m6-l3",
        title: "Primeiros passos profissionais",
        minutes: 10,
        blocks: [
          { type: "p", text: "Escrever bem é metade do caminho. A outra metade é saber onde colocar o trabalho, como proteger suas ideias e como construir uma rede de contatos na indústria." },
          { type: "list", items: [
            "Concursos e editais: LAB Novas Histórias, Prêmio ABRA, editais de fomento de curtas e longas;",
            "Portfólio: um site simples com loglines, sinopses e amostras do seu trabalho;",
            "Networking: festivais, mostras, cursos e comunidades de roteiristas;",
            "Agentes e representantes: procure quando tiver um portfólio consistente, não antes;",
            "Registro de obra: proteja seu roteiro na Biblioteca Nacional ou em serviços de registro de propriedade intelectual.",
          ] },
          { type: "h", text: "Proteja sua obra" },
          { type: "p", text: "No Brasil, o direito autoral nasce com a criação, mas o registro é a prova pública de autoria. Registrar um roteiro custa pouco e evita dores de cabeça. Nunca envie seu roteiro completo sem registro — envie a sinopse primeiro." },
          { type: "tip", text: "Constância vence talento. Um roteirista que entrega uma versão por mês por um ano constrói mais carreira do que um gênio que escreve uma obra-prima a cada cinco anos." },
        ],
      },
    ],
  },
];

export const QUIZ = [
  {
    question: "Na estrutura de três atos, o que acontece no Ato 2?",
    options: [
      "A apresentação do mundo e dos personagens",
      "A confrontação: complicações crescentes e ponto médio",
      "O clímax e o desfecho da história",
      "Apenas cenas de alívio cômico",
    ],
    answer: 1,
  },
  {
    question: "Qual é a diferença entre desejo e necessidade de um personagem?",
    options: [
      "Não há diferença — são sinônimos",
      "Desejo é o que ele quer; necessidade é o que ele precisa aprender",
      "Necessidade é o objetivo e desejo é o tema",
      "Desejo é inconsciente e necessidade é consciente",
    ],
    answer: 1,
  },
  {
    question: "O que é uma slugline em um roteiro?",
    options: [
      "A frase que resume a história",
      "A linha que indica INT./EXT., local e momento da cena",
      "O nome do personagem em maiúsculas",
      "A indicação de transição entre cenas",
    ],
    answer: 1,
  },
  {
    question: "O que é subtexto em um diálogo?",
    options: [
      "A fala escrita entre parênteses",
      "O significado real por trás do que é dito",
      "O texto que aparece na tela como legenda",
      "A tradução do diálogo para outro idioma",
    ],
    answer: 1,
  },
  {
    question: "Quantas páginas tem, em média, um longa-metragem no padrão Hollywood?",
    options: [
      "Entre 20 e 40 páginas",
      "Entre 50 e 60 páginas",
      "Entre 90 e 120 páginas",
      "Mais de 200 páginas",
    ],
    answer: 2,
  },
  {
    question: "O que é a 'virada' de uma cena?",
    options: [
      "A troca de câmera durante a filmagem",
      "A mudança que ocorre até o fim da cena",
      "O momento em que o personagem sai de cena",
      "A transição para a próxima cena",
    ],
    answer: 1,
  },
];

export const ALL_LESSONS: { module: Module; lesson: Lesson }[] = MODULES.flatMap((m) =>
  m.lessons.map((lesson) => ({ module: m, lesson }))
);

export function findLesson(lessonId: string) {
  return ALL_LESSONS.find((x) => x.lesson.id === lessonId);
}

export function lessonIndex(lessonId: string) {
  return ALL_LESSONS.findIndex((x) => x.lesson.id === lessonId);
}
