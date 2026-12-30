import {
  activitySpec as activity,
  assessmentSpec as assessment,
  lessonSpec as lesson,
  type DisciplineConfig,
  type LessonSpec,
} from "../academic";

export interface DisciplineInput {
  title: string;
  description: string;
  objectives: string[];
  activityTitle: string;
  deliverable: string;
  minutes: number;
  instructions?: string[];
  criteria?: string[];
  assessmentTitle?: string;
  assessmentCriteria?: string[];
  lessons?: LessonSpec[];
}

/** Cria uma disciplina com atividade, avaliação e aulas avancerçadas.
 * Os textos de orientação são específicos da atividade informada; os criteria
 * podem ser personalizados quando a disciplina exigir uma rúbrica própria.
 */
export function discipline(input: DisciplineInput): DisciplineConfig {
  return {
    title: input.title,
    description: input.description,
    objectives: input.objectives,
    activity: activity(
      input.activityTitle,
      `Prática orientada de ${input.title.toLowerCase()}, com entrega documentada.`,
      input.instructions ?? [
        `Realize ${input.activityTitle.toLowerCase()} com um exemplo concreto.`,
        "Registre decisões, resultados e limitações para revisão.",
      ],
      input.deliverable,
      input.minutes,
      input.criteria ?? [
        "Entrega completa e coerente com os objetivos.",
        "Processo, decisões e limitações documentados.",
      ],
    ),
    assessment: assessment(
      input.assessmentTitle ?? `Avaliação de ${input.title}`,
      "Verificação dos objetivos e da aplicação dos conteúdos.",
      input.assessmentCriteria ?? [
        "Conteúdo aplicado com precisão.",
        "Entrega e justificativas coerentes.",
      ],
      60,
    ),
    newLessons: input.lessons ?? [],
  };
}

/** Aula avançada com teoria, aplicação, prática e orientação de revisão. */
export function advancedLesson(
  title: string,
  concept: string,
  application: string,
  practice: string,
  tip: string,
  minutes = 90,
): LessonSpec {
  return lesson(title, minutes, concept, application, practice, tip);
}
