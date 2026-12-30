import {
  activitySpec,
  assessmentSpec,
  buildAcademicCourse,
  lessonSpec,
  projectSpec,
  type AcademicCourse,
  type CourseConfig,
  type DisciplineConfig,
  type ModuleConfig,
} from "../academic";
import type { QuizQuestion } from "../types";

export type SeedLesson = string;

export interface SeedDiscipline {
  title: string;
  knowledge: string;
  lessons: [SeedLesson, SeedLesson, SeedLesson];
  deliverable: string;
}

export interface SeedModule {
  title: string;
  description: string;
  caseStudy: string;
  disciplines: [SeedDiscipline, SeedDiscipline, SeedDiscipline];
  projectTitle: string;
  projectBrief: string;
  deliverables: string[];
  criteria: string[];
}

export interface SeedQuiz {
  question: string;
  options: string[];
  answer: number;
  hint: string;
  /** Índice global da aula na grade; facilita a revisão sem IDs frágeis. */
  lesson: number;
}

export interface SeedCourse {
  id: string;
  area: string;
  category: string;
  name: string;
  shortTitle: string;
  title: string;
  description: string;
  longDescription: string;
  level: string;
  objectives: string[];
  prerequisites: string[];
  competencies: string[];
  completionCriteria?: string[];
  professionalProfile: string;
  methodology?: string[];
  certificateNote?: string;
  referenceIds?: string[];
  modules: SeedModule[];
  quiz: SeedQuiz[];
  pace?: { lesson?: number; activity?: number; assessment?: number; project?: number };
  legacyPrefix?: string;
  legacyModuleCount?: number;
}

function discipline(seed: SeedDiscipline, pace: Required<NonNullable<SeedCourse["pace"]>>): DisciplineConfig {
  const subject = seed.title.toLowerCase();
  return {
    title: seed.title,
    description: seed.knowledge,
    objectives: [
      `Compreender ${subject} e relacionar conceitos a evidências.`,
      `Aplicar ${subject} em uma situação profissional com justificativas.`,
    ],
    activity: activitySpec(
      `${seed.title}: prática orientada`,
      seed.knowledge,
      [
        "Analise um caso concreto e separe fatos, interpretações e lacunas de informação.",
        `Produza uma entrega curta sobre ${subject}, aplicando os conceitos da disciplina.`,
        "Revise a entrega com os critérios e registre o que precisa ser melhorado.",
      ],
      seed.deliverable,
      pace.activity,
      [
        "Entrega completa e coerente com os objetivos da disciplina.",
        "Conceitos aplicados com precisão e exemplos verificáveis.",
        "Decisões, limitações e revisão documentadas.",
      ],
    ),
    assessment: assessmentSpec(
      `Avaliação formativa — ${seed.title}`,
      "Verificação dos objetivos por meio de uma aplicação curta e de justificativa.",
      [
        "Conceitos reconhecidos e aplicados sem confusão.",
        "Análise coherente e entrega dentro do escopo.",
      ],
      pace.assessment,
    ),
    newLessons: seed.lessons.map((title) =>
      lessonSpec(
        title,
        pace.lesson,
        `${seed.knowledge} O foco desta aula é o conteúdo “${title}”, com análise de exemplos e critérios de aplicação.`,
        `Na aplicação do conteúdo “${title}”, identifique os elementos essenciais, compare duas situações e registre as decisões que produzem resultados observáveis.`,
        `Produza uma entrega curta sobre “${title}”, indicando evidências, alternativas e próximos passos.`,
        "Separe fatos, interpretações e conclusões antes de revisar a entrega.",
      ),
    ),
  };
}

function module(seed: SeedModule, pace: Required<NonNullable<SeedCourse["pace"]>>): ModuleConfig {
  return {
    title: seed.title,
    description: seed.description,
    caseStudy: seed.caseStudy,
    disciplines: seed.disciplines.map((item) => discipline(item, pace)) as ModuleConfig["disciplines"],
    project: projectSpec(
      seed.projectTitle,
      seed.projectBrief,
      seed.deliverables,
      seed.criteria,
      pace.project,
    ),
  };
}

export function d(
  title: string,
  knowledge: string,
  lessons: [SeedLesson, SeedLesson, SeedLesson],
  deliverable: string,
): SeedDiscipline {
  return { title, knowledge, lessons, deliverable };
}

export function m(
  title: string,
  description: string,
  caseStudy: string,
  disciplines: [SeedDiscipline, SeedDiscipline, SeedDiscipline],
  projectTitle: string,
  projectBrief: string,
  deliverables: string[],
  criteria: string[],
): SeedModule {
  return { title, description, caseStudy, disciplines, projectTitle, projectBrief, deliverables, criteria };
}

/** Converte uma grade curta e editorial em um curso completo e validável. */
export function makeCourse(seed: SeedCourse): AcademicCourse {
  const pace = {
    lesson: seed.pace?.lesson ?? 60,
    activity: seed.pace?.activity ?? 90,
    assessment: seed.pace?.assessment ?? 45,
    project: seed.pace?.project ?? 360,
  };
  const config: CourseConfig = {
    area: seed.area,
    category: seed.category,
    name: seed.name,
    shortTitle: seed.shortTitle,
    title: seed.title,
    description: seed.description,
    longDescription: seed.longDescription,
    level: seed.level,
    objectives: seed.objectives,
    prerequisites: seed.prerequisites,
    competencies: seed.competencies,
    completionCriteria: seed.completionCriteria ?? [
      "A entrega final deve apresentar processo, revisão e critérios de qualidade.",
    ],
    professionalProfile: seed.professionalProfile,
    methodology: seed.methodology,
    certificateNote: seed.certificateNote,
    referenceIds: seed.referenceIds,
    modules: seed.modules.map((item) => module(item, pace)),
    additionalQuiz: seed.quiz.map((question) => ({
      question: question.question,
      options: question.options,
      answer: question.answer,
      hint: question.hint,
      lessonId: "",
    })),
  };
  const course = buildAcademicCourse(seed.id, config, {
    legacyPrefix: seed.legacyPrefix,
    legacyModuleCount: seed.legacyModuleCount,
    pace,
  });
  const lessons = course.modules.flatMap((item) => item.lessons);
  course.quiz = seed.quiz.map((question): QuizQuestion => ({
    question: question.question,
    options: question.options,
    answer: question.answer,
    hint: question.hint,
    lessonId: lessons[question.lesson]?.id ?? lessons[0]?.id ?? "",
  }));
  return course;
}
