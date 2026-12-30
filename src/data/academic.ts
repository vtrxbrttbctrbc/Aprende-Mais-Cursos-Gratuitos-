import type { Course, Lesson, Module, QuizQuestion } from "./types";

export interface Activity {
  id: string;
  title: string;
  description: string;
  instructions: string[];
  deliverable: string;
  minutes: number;
  criteria: string[];
}

export interface DisciplineAssessment {
  id: string;
  title: string;
  description: string;
  criteria: string[];
  minutes: number;
}

export interface AcademicLesson extends Lesson {
  disciplineId: string;
  referenceIds?: string[];
  legacyIds?: string[];
}

export interface Discipline {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  lessons: AcademicLesson[];
  activity: Activity;
  assessment: DisciplineAssessment;
  referenceIds?: string[];
}

export interface Project {
  id: string;
  title: string;
  brief: string;
  deliverables: string[];
  criteria: string[];
  minutes: number;
}

export interface AcademicModule extends Module {
  lessons: AcademicLesson[];
  disciplines: Discipline[];
  project: Project;
  caseStudy?: string;
}

export interface AcademicCourse extends Omit<Course, "modules"> {
  area: string;
  longDescription: string;
  objectives: string[];
  prerequisites: string[];
  competencies: string[];
  completionCriteria: string[];
  workloadHours: number;
  professionalProfile?: string;
  methodology?: string[];
  certificateNote?: string;
  referenceIds?: string[];
  modules: AcademicModule[];
}

export interface LessonSpec {
  title: string;
  minutes: number;
  concept: string;
  application: string;
  practice: string;
  tip: string;
}

export interface DisciplineConfig {
  title: string;
  description: string;
  objectives: string[];
  activity: Omit<Activity, "id">;
  assessment: Omit<DisciplineAssessment, "id">;
  newLessons?: LessonSpec[];
  referenceIds?: string[];
}

export interface ModuleConfig {
  title?: string;
  description?: string;
  disciplines: [DisciplineConfig, DisciplineConfig, DisciplineConfig];
  project: Omit<Project, "id">;
  caseStudy?: string;
}

export interface CourseConfig {
  area: string;
  name: string;
  shortTitle: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  level: string;
  objectives: string[];
  prerequisites: string[];
  competencies: string[];
  completionCriteria: string[];
  modules: ModuleConfig[];
  additionalQuiz: QuizQuestion[];
  professionalProfile?: string;
  methodology?: string[];
  certificateNote?: string;
  referenceIds?: string[];
}

export const lessonSpec = (
  title: string,
  minutes: number,
  concept: string,
  application: string,
  practice: string,
  tip: string,
): LessonSpec => ({ title, minutes, concept, application, practice, tip });

export const activitySpec = (
  title: string,
  description: string,
  instructions: string[],
  deliverable: string,
  minutes: number,
  criteria: string[],
): Omit<Activity, "id"> => ({ title, description, instructions, deliverable, minutes, criteria });

export const assessmentSpec = (
  title: string,
  description: string,
  criteria: string[],
  minutes: number,
): Omit<DisciplineAssessment, "id"> => ({ title, description, criteria, minutes });

export const projectSpec = (
  title: string,
  brief: string,
  deliverables: string[],
  criteria: string[],
  minutes: number,
): Omit<Project, "id"> => ({ title, brief, deliverables, criteria, minutes });

export interface BuildOptions {
  /** Prefixo dos módulos legados, usado para não perder IDs já salvos. */
  legacyPrefix?: string;
  legacyModuleCount?: number;
  pace?: { lesson?: number; activity?: number; assessment?: number; project?: number };
}

function fallbackLessons(title: string, description: string, minutes: number): LessonSpec[] {
  return [
    ["Fundamentos", "conceitos e vocabulário"],
    ["Aplicação", "análise de um caso concreto"],
    ["Prática e revisão", "produção de uma entrega verificável"],
  ].map(([label, focus]) =>
    lessonSpec(
      `${title}: ${label}`,
      minutes,
      `${description} Nesta etapa, ${focus} de ${title.toLowerCase()} é examinado com critérios explícitos.`,
      `Relacione ${focus} a uma situação profissional e registre as decisões tomadas.`,
      `Produza uma análise curta de ${title.toLowerCase()}, indicando evidências, limitações e próximos passos.`,
      "Separe fato, interpretação e conclusão antes de finalizar a entrega.",
    ),
  );
}

function makeLesson(spec: LessonSpec, id: string, disciplineId: string, referenceIds?: string[], caseStudy?: string): AcademicLesson {
  return {
    id,
    disciplineId,
    referenceIds,
    title: spec.title,
    minutes: spec.minutes,
    blocks: [
      { type: "p", text: spec.concept },
      { type: "h", text: "Aplicação técnica" },
      { type: "p", text: spec.application },
      { type: "h", text: "Prática orientada" },
      {
        type: "list",
        items: [
          spec.practice,
          "Registre decisões, evidências e limitações para facilitar a revisão.",
          "Use os critérios da disciplina antes de considerar a atividade concluída.",
        ],
      },
      { type: "tip", text: spec.tip },
      ...(caseStudy
        ? [
            { type: "h" as const, text: "Caso para análise" },
            { type: "example" as const, title: "Situação profissional", lines: [caseStudy] },
          ]
        : []),
    ],
  };
}

/**
 * Constrói a grade acadêmica sem depender do texto legado. Os IDs dos quatro
 * cursos originais mantêm o padrão m1-l1, med-m1-l1 etc.; assim, o progresso
 * salvo antes da expansão continua válido.
 */
export function buildAcademicCourse(
  courseId: string,
  config: CourseConfig,
  options: BuildOptions = {},
): AcademicCourse {
  const pace = options.pace ?? {};
  const lessonMinutes = pace.lesson ?? 60;
  const modules: AcademicModule[] = config.modules.map((moduleConfig, moduleIndex) => {
    const useLegacy = options.legacyPrefix !== undefined && moduleIndex < (options.legacyModuleCount ?? 0);
    const moduleId = useLegacy
      ? `${options.legacyPrefix}m${moduleIndex + 1}`
      : `${courseId}-m${moduleIndex + 1}`;
    let lessonNumber = 0;

    const disciplines: Discipline[] = moduleConfig.disciplines.map((disciplineConfig, disciplineIndex) => {
      const disciplineId = `${moduleId}-d${disciplineIndex + 1}`;
      const specs = disciplineConfig.newLessons?.length
        ? disciplineConfig.newLessons
        : fallbackLessons(disciplineConfig.title, disciplineConfig.description, lessonMinutes);
      const lessons = specs.map((spec) => {
        lessonNumber += 1;
        return makeLesson(
          { ...spec, minutes: spec.minutes || lessonMinutes },
          `${moduleId}-l${lessonNumber}`,
          disciplineId,
          disciplineConfig.referenceIds ?? config.referenceIds,
          moduleConfig.caseStudy,
        );
      });
      return {
        id: disciplineId,
        title: disciplineConfig.title,
        description: disciplineConfig.description,
        objectives: disciplineConfig.objectives,
        lessons,
        activity: { ...disciplineConfig.activity, id: `${disciplineId}-activity` },
        assessment: { ...disciplineConfig.assessment, id: `${disciplineId}-assessment` },
        referenceIds: disciplineConfig.referenceIds ?? config.referenceIds,
      };
    });

    const project: Project = { ...moduleConfig.project, id: `${moduleId}-project` };
    return {
      id: moduleId,
      number: moduleIndex + 1,
      title: moduleConfig.title ?? `Módulo ${moduleIndex + 1}`,
      description: moduleConfig.description ?? "",
      lessons: disciplines.flatMap((discipline) => discipline.lessons),
      disciplines,
      project,
      caseStudy: moduleConfig.caseStudy,
    };
  });

  const firstLessonId = modules[0]?.lessons[0]?.id ?? "";
  const quiz = config.additionalQuiz.length
    ? config.additionalQuiz.map((question) => ({
        ...question,
        lessonId: question.lessonId || firstLessonId,
      }))
    : modules.map((module) => ({
        question: `Quais são os critérios essenciais de ${module.title}?`,
        options: [
          "Comprender os objetivos, aplicar os conceitos e justificar a prática.",
          "Decorar apenas nomes, sem relacionar os conceitos.",
          "Ignorar as limitações da atividade.",
          "Copiar uma entrega sem análise.",
        ],
        answer: 0,
        hint: `Releia as disciplinas e o projeto de ${module.title}.`,
        lessonId: module.lessons[0]?.id ?? firstLessonId,
      }));

  const lessonCount = modules.reduce((sum, module) => sum + module.lessons.length, 0);
  const activityCount = modules.reduce((sum, module) => sum + module.disciplines.length, 0);
  const contentMinutes = modules.reduce(
    (sum, module) =>
      sum +
      module.lessons.reduce((moduleSum, lesson) => moduleSum + lesson.minutes, 0) +
      module.disciplines.reduce(
        (disciplineSum, discipline) =>
          disciplineSum + discipline.activity.minutes + discipline.assessment.minutes,
        0,
      ) +
      module.project.minutes,
    0,
  );
  const workloadHours = Math.round((contentMinutes + quiz.length * 6) / 60);
  const passingScore = Math.ceil(quiz.length * 0.75);

  return {
    id: courseId,
    area: config.area,
    name: config.name,
    shortTitle: config.shortTitle,
    title: config.title,
    category: config.category,
    description: config.description,
    longDescription: config.longDescription,
    level: config.level,
    workload: `${workloadHours} horas`,
    workloadHours,
    objectives: config.objectives,
    prerequisites: config.prerequisites,
    competencies: config.competencies,
    professionalProfile: config.professionalProfile,
    methodology: config.methodology ?? [
      "Estudo orientado por objetivos e exemplos técnicos.",
      "Prática com entrega, critérios e revisão.",
      "Avaliação formativa e projeto integrador.",
    ],
    certificateNote: config.certificateNote,
    referenceIds: config.referenceIds ?? [],
    completionCriteria: [
      `Concluir as ${lessonCount} aulas da grade curricular.`,
      `Concluir as ${activityCount} atividades práticas das disciplinas.`,
      `Entregar os ${modules.length} projetos de módulo com os produtos solicitados.`,
      `Alcançar pelo menos ${passingScore} de ${quiz.length} acertos na avaliação final.`,
      ...config.completionCriteria,
    ],
    modules,
    quiz,
  };
}
