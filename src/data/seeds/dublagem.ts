import { simpleCourse } from "./simple";

export const DUBLAGEM_SEED = simpleCourse({
  id: "dublagem",
  area: "Audiovisual e Performance",
  category: "Dublagem, Adaptação e Animação 2D",
  name: "Dublagem e Animação 2D",
  shortTitle: "Dublagem Profissional",
  title: "Dublagem, Adaptação e Animação 2D",
  description: "Técnica vocal, sincronismo, adaptação, interpretação e construção de uma cena animada.",
  longDescription: "Formação avançada que integra técnica vocal, tradução audiovisual, sincronismo e linguagem da animação 2D. Os exercícios usam casos fictícios e projetos de portfólio com critérios de revisão.",
  level: "Avançado",
  objectives: ["Desenvolver controle respiratório, dicção e interpretação vocal.", "Adaptar textos preservando sentido, tom e sincronismo.", "Trabalhar com direção de dublagem e pós-produção.", "Construir uma cena de animação 2D com portfólio técnico."],
  prerequisites: ["Interesse por voz, audiovisual e tradução.", "Não é necessário experiência profissional prévia."],
  competencies: ["Controle vocal e interpretação.", "Adaptação e sincronismo.", "Comunicação com direção e equipe.", "Produção de cena animada e portfólio."],
  professionalProfile: "Dublador, adaptador, diretor de dublagem ou produtor de conteúdo animado em formação.",
  referenceIds: ["dubbing-effect", "dubbing-culture"],
  legacyPrefix: "dub-",
  legacyModuleCount: 6,
  pace: { lesson: 75, activity: 90, assessment: 45, project: 540 },
  modules: [
    { title: "Fundamentos da Dublagem", disciplines: ["Funções da Voz", "Linguagem Audiovisual", "Adaptação Ética"] },
    { title: "Técnica Vocal", disciplines: ["Respiração e Apoio", "Dicção e Articulação", "Ressonância e Timbre"] },
    { title: "Sincronismo e Adaptação", disciplines: ["Sincronia Labial", "Timing e Ritmo", "Adaptação de Texto"] },
    { title: "Interpretação e Personagem", disciplines: ["Intenção e Emoção", "Personagem", "Direção e Feedback"] },
    { title: "Estúdio e Pós-produção", disciplines: ["Rotina de Estúdio", "Edição de Áudio", "Controle de Qualidade"] },
    { title: "Animação 2D e Projeto Final", disciplines: ["Fundamentos da Animação 2D", "Storyboard Animado", "Portfólio e Projeto Final"] },
  ],
});
