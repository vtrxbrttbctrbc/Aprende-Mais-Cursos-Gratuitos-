import { makeCourse, d, m, type SeedCourse, type SeedModule } from "./shared";
import type { AcademicCourse } from "../academic";

const FOUNDATIONS: Record<string, string> = {
  roteiro: "O roteiro transforma intenção narrativa em ação, fala e continuidade. A estrutura deve ser diagnosticada por causa e efeito, e cada cena precisa produzir uma mudança observável.",
  medicina: "A semiologia organiza sinais, sintomas e história para apoiar avaliação segura. A anamnese, a observação e os sinais vitais precisam ser interpretados em contexto, sem diagnóstico automático.",
  desenho: "A observação compara proporções, formas e relações espaciais. Volume, luz e detalhe são construídos por decisões técnicas e revisão, não por cópia automática.",
  dublagem: "A dublagem articula voz, imagem e tradução. Interpretação, sincronismo e adaptação precisam preservar o sentido e o ritmo da cena.",
  fotografia: "A exposição combina abertura, tempo de obturação e ISO. Luz, composição e edição trabalham juntas para construir uma imagem com intenção.",
  web: "HTML define a estrutura semântica, CSS controla apresentação e layout, e JavaScript manipula o DOM. Acessibilidade e testes fazem parte da construção, não de uma etapa opcional.",
  dados: "A análise começa pela qualidade dos dados. Limpeza, estatística descritiva e visualização devem produzir conclusões com evidências e limitações explícitas.",
  animacao: "O movimento depende de posição, timing e interpolação. Storyboard, desenho e som precisam formar uma sequência coerente antes da revisão final.",
  "direcao-visual": "A direção visual traduz intenção narrativa em composição, ponto de vista, movimento de câmera e bloqueio. Cada decisão precisa servir à cena, à continuidade e à colaboração com os departamentos.",
};

const CASES: Record<string, string> = {
  roteiro: "Um curta de 12 minutos precisa transformar uma ideia em uma escaleta de oito cenas sem perder o conflito central.",
  medicina: "Uma simulação de atendimento registra sinais vitais e uma queixa; a equipe deve priorizar avaliação sem diagnosticar.",
  desenho: "Uma prancha de observação precisa manter proporção, volume e hierarquia antes dos detalhes.",
  dublagem: "Uma cena dublada precisa adaptar a fala ao movimento labial sem perder sentido nem ritmo.",
  fotografia: "Um retrato com contraluz exige decisão de exposição e composição antes da edição.",
  web: "Uma página de cadastro precisa ser semântica, responsiva, acessível e testável com teclado.",
  dados: "Uma planilha com valores faltantes e duplicados precisa ser limpa antes da análise.",
  animacao: "Uma cena de dois segundos precisa definir quadros-chave, timing e som coerentes.",
  "direcao-visual": "Uma cena de diálogo em um corredor precisa definir enquadramento, movimento de câmera e posições dos atores sem perder a continuidade espacial.",
};

export interface SimpleModule {
  title: string;
  disciplines: [string, string, string];
}

export interface SimpleCourse extends Omit<SeedCourse, "modules" | "quiz"> {
  modules: SimpleModule[];
  quiz?: SeedCourse["quiz"];
}

/** Gera uma grade completa a partir de títulos editoriais curtos e consistentes. */
export function simpleCourse(seed: SimpleCourse): AcademicCourse {
  const foundation = FOUNDATIONS[seed.id] ?? "A formação integra conceitos e exemplos e prática orientada.";
  const caseStudy = CASES[seed.id] ?? `Caso prático de ${seed.name}.`;
  const modules: SeedModule[] = seed.modules.map((module) => {
    const disciplines = module.disciplines.map((title) =>
      d(
        title,
        `${foundation} A disciplina ${title} aprofunda este tema com exemplos, aplicação e critérios de revisão.`,
        [`Conceitos de ${title}`, `Aplicação de ${title}`, `Estudo de caso: ${title}`],
        `Registro prático de ${title}: análise, entrega e revisão.`,
      ),
    ) as [ReturnType<typeof d>, ReturnType<typeof d>, ReturnType<typeof d>];
    return m(
      module.title,
      `Este módulo desenvolve ${module.title.toLowerCase()} com progressão de conceitos, prática e avaliação.`,
      caseStudy,
      disciplines,
      `Projeto — ${module.title}`,
      `Desenvolver uma entrega prática que integre os conceitos de ${module.title.toLowerCase()}.`,
      ["Análise do caso", "Entrega prática", "Registro de revisão"],
      ["Conceitos aplicados com precisão", "Decisões justificadas", "Revisão documentada"],
    );
  });
  const quiz = seed.quiz ?? modules.slice(0, 6).map((module, index) => ({
    question: `Quais são os objetivos de aprendizagem de ${module.title}?`,
    options: [
      `Desenvolver ${module.title.toLowerCase()} com prática e critérios de revisão.`,
      "Decorar nomes sem aplicar os conceitos.",
      "Ignorar as evidências do caso.",
      "Copiar uma entrega sem análise.",
    ],
    answer: 0,
    hint: `Releia as disciplinas e o projeto de ${module.title}.`,
    lesson: Math.min(index * 9, modules.length * 9 - 1),
  }));
  return makeCourse({ ...seed, modules, quiz });
}
