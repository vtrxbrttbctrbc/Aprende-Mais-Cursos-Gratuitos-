import { simpleCourse } from "./simple";

export const DIRECAO_VISUAL_SEED = simpleCourse({
  id: "direcao-visual",
  area: "Artes do Audiovisual",
  category: "Direção, Composição e Narrativa Visual",
  name: "Direção Visual",
  shortTitle: "Direção Visual",
  title: "Direção Visual: Composição, Câmera e Narrativa",
  description: "Composição, ponto de vista, movimento de câmera e direção de cena para construir uma linguagem visual coerente.",
  longDescription: "Formação prática em direção visual que integra análise de roteiro, composição, câmera, bloqueio de atores, continuidade espacial e revisão de projetos. Cada prática desenvolve decisões justificáveis para cinema, vídeo, publicidade e conteúdo digital.",
  level: "Intermediário",
  objectives: [
    "Traduzir a intenção narrativa em decisões de composição e ponto de vista.",
    "Planejar movimento de câmera, bloqueio e ritmo da cena.",
    "Coordenar escolhas visuais com fotografia, arte e atuação.",
    "Desenvolver e revisar um projeto visual integrador.",
  ],
  prerequisites: [
    "Interesse por cinema, fotografia ou produção audiovisual.",
    "Noções básicas de leitura de imagens e interesse por prática de cena.",
  ],
  competencies: [
    "Composição e ponto de vista.",
    "Movimento de câmera e bloqueio.",
    "Continuidade espacial e ritmo.",
    "Planejamento e revisão de projetos visuais.",
  ],
  professionalProfile: "Diretor de cena, diretor de fotografia em formação, criador de conteúdo audiovisual ou profissional de pré-produção visual.",
  referenceIds: ["roteiro-narrative", "photo-composition"],
  pace: { lesson: 60, activity: 90, assessment: 45, project: 360 },
  modules: [
    { title: "Linguagem Visual", disciplines: ["Composição de Cena", "Câmera e Ponto de Vista", "Luz e Atmosfera"] },
    { title: "Direção de Cena", disciplines: ["Direção de Atores", "Bloqueio e Movimento", "Ritmo e Transição"] },
    { title: "Planejamento Visual", disciplines: ["Storyboard e Escaleta", "Direção de Fotografia", "Continuidade e Geografia"] },
    { title: "Finalização e Portfólio", disciplines: ["Montagem e Revisão", "Direção de Arte", "Projeto de Portfólio"] },
  ],
  quiz: [
    {
      question: "Qual decisão mais diretamente organiza a atenção dentro do quadro?",
      options: [
        "Retirar toda a luz da cena.",
        "Copiar apenas a última cena do filme.",
        "Composição e ponto de vista.",
        "Ignorar o roteiro e o personagem.",
      ],
      answer: 2,
      hint: "Relacione enquadramento, elementos da cena e intenção narrativa.",
      lesson: 0,
    },
    {
      question: "Por que o movimento de câmera deve ter uma motivação narrativa?",
      options: [
        "Para comunicar uma mudança, emoção ou intenção.",
        "Para aumentar o custo da produção.",
        "Para dispensar a revisão da cena.",
        "Para eliminar a necessidade de composição.",
      ],
      answer: 0,
      hint: "Releia a disciplina Câmera e Ponto de Vista.",
      lesson: 3,
    },
    {
      question: "O que deve ser preservado ao planejar bloqueio e geografia da cena?",
      options: [
        "Somente a aparência das roupas.",
        "A ordem aleatória dos planos.",
        "A exclusão dos atores do quadro.",
        "A continuidade espacial e as intenções dos personagens.",
      ],
      answer: 3,
      hint: "Revise Bloqueio e Movimento e Continuidade e Geografia.",
      lesson: 12,
    },
    {
      question: "Qual entrega demonstra melhor a aplicação da direção visual?",
      options: [
        "Uma lista de equipamentos sem justificativa.",
        "Uma cena revisada com composição, movimento e continuidade coerentes.",
        "Uma cópia de um filme sem análise.",
        "Um storyboard sem relação com o roteiro.",
      ],
      answer: 1,
      hint: "Revise o projeto de módulo e os critérios de revisão.",
      lesson: 27,
    },
  ],
});
