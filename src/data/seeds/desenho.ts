import { simpleCourse } from "./simple";

export const DESENHO_SEED = simpleCourse({
  id: "desenho",
  area: "Artes Visuais",
  category: "Desenho Detalhado e Representa\u00e7\u00e3o",
  name: "Desenho Detalhado",
  shortTitle: "Desenho Detalhado",
  title: "Desenho Detalhado: Observação, Forma e Composição",
  description: "Do estudo da observação à construção de imagens detalhadas, com perspectiva, luz, textura e portfólio.",
  longDescription: "Formação avançada em desenho de observação e construção visual. A grade desenvolve repertório técnico por meio de exercícios progressivos, análise de obras, casos e projetos com critérios de revisão.",
  level: "Avançado",
  objectives: ["Observar proporções, formas e relações espaciais.", "Construir volume, luz e textura por decisões técnicas.", "Organizar composição e detalhes para comunicar ideias.", "Produzir e revisar um portfólio coerente."],
  prerequisites: ["Material básico de desenho e disposição para prática de observação.", "Experiência prévia não é obrigatória."],
  competencies: ["Desenho de observação e perspectiva.", "Construção de forma, volume e luz.", "Hierarquia de detalhes e textura.", "Composição e portfólio."],
  professionalProfile: "Ilustrador, concept artist, designer visual ou estudante de desenho detalhado.",
  referenceIds: ["desenho-cognitive", "desenho-learning"],
  legacyPrefix: "des-",
  legacyModuleCount: 6,
  pace: { lesson: 75, activity: 90, assessment: 45, project: 540 },
  modules: [
    { title: "Observação e Perspectiva", disciplines: ["Observação Visual", "Perspectiva Linear", "Materiais e Ergonomia"] },
    { title: "Forma, Volume e Luz", disciplines: ["Forma e Volume", "Luz e Sombra", "Escalas de Valor"] },
    { title: "Proporção e Anatomia", disciplines: ["Proporção do Corpo", "Construção da Figura", "Anatomia Básica"] },
    { title: "Textura e Detalhe", disciplines: ["Textura", "Hierarquia de Detalhes", "Acabamento"] },
    { title: "Composição e Narrativa Visual", disciplines: ["Composição", "Narrativa Visual", "Apresentação"] },
    { title: "Revisão e Projeto Final", disciplines: ["Crítica de Obra", "Portfólio", "Projeto Final"] },
  ],
});
