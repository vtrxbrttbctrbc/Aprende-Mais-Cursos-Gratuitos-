import { simpleCourse } from "./simple";

export const ROTEIRO_SEED = simpleCourse({
  id: "roteiro",
  area: "Artes do Audiovisual",
  category: "Roteirização e Desenvolvimento de Projetos",
  name: "Roteiro para Cinema e Audiovisual",
  shortTitle: "Roteiro Profissional",
  title: "Roteiro para Cinema, Séries e Audiovisual",
  description: "Da ideia ao pacote de entrega: estrutura, personagens, cena, formatação e revisão profissional.",
  longDescription: "Formação avançada que acompanha o percurso do roteirista desde o diagnóstico de uma ideia até a entrega de documentos para direção e produção. Cada módulo combina teoria, análise de obras, casos profissionais e projetos com critérios objetivos.",
  level: "Avançado",
  objectives: ["Desenvolver projetos com estrutura, personagens e conflito coerentes.", "Aplicar formatação, continuidade e controle de versão.", "Analisar e reescrever cenas com base em objetivos dramáticos.", "Organizar tratamento, escaleta, sinopse e pitch."],
  prerequisites: ["Leitura e escrita em português e interesse por audiovisual.", "Análise prévia de episódios e temporadas para o módulo de serialidade."],
  competencies: ["Diagnóstico narrativo e construção de conflito.", "Construção de personagens e arcos.", "Escrita de cena com subtexto e linguagem visual.", "Revisão em camadas e portfólio."],
  professionalProfile: "Roteirista de desenvolvimento, escritor de episódios e analista de projetos audiovisuais.",
  referenceIds: ["roteiro-narrative", "roteiro-screenplay"],
  legacyPrefix: "",
  legacyModuleCount: 6,
  pace: { lesson: 75, activity: 90, assessment: 45, project: 540 },
  modules: [
    { title: "Desenvolvimento Narrativo", disciplines: ["Fundamentos do Roteiro", "Estrutura, Tratamento e Escaleta", "Formatos, Gênero e Logline"] },
    { title: "Estrutura Narrativa e Serialidade", disciplines: ["Estruturas e Pontos de Virada", "Arcos, Antagonismo e Subtrama", "Estrutura Serial e Temporadas"] },
    { title: "Personagens e Universo", disciplines: ["Desejo, Necessidade e Arco", "Conflito e Relações de Poder", "Universo e Mitologia"] },
    { title: "Cena e Linguagem Visual", disciplines: ["Diálogo e Subtexto", "Construção de Cena e Ritmo", "Linguagem Visual e Storyboard"] },
    { title: "Formatação e Documentos de Produção", disciplines: ["Padrão Profissional", "Revisão em Camadas", "Documentos de Desenvolvimento"] },
    { title: "Revisão, Mercado e Projeto Integrador", disciplines: ["Revisão e Retorno Crítico", "Colaboração, Contratos e Direitos", "Projeto Integrador e Carreira"] },
  ],
});
