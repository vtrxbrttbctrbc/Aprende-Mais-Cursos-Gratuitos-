import type { AcademicCourse, AcademicLesson, AcademicModule, Discipline } from "./academic";
import { ROTEIRO_SEED } from "./seeds/roteiro";
import { MEDICINE_SEED } from "./seeds/medicina";
import { DESENHO_SEED } from "./seeds/desenho";
import { DUBLAGEM_SEED } from "./seeds/dublagem";
import { FOTOGRAFIA_SEED, WEB_SEED, DADOS_SEED, ANIMACAO_SEED } from "./seeds/extra";
import { DIRECAO_VISUAL_SEED } from "./seeds/direcao";

export const COURSES: AcademicCourse[] = [
  ROTEIRO_SEED,
  MEDICINE_SEED,
  DESENHO_SEED,
  DUBLAGEM_SEED,
  FOTOGRAFIA_SEED,
  WEB_SEED,
  DADOS_SEED,
  ANIMACAO_SEED,
  DIRECAO_VISUAL_SEED,
];

export function getCourseById(id: string): AcademicCourse {
  return COURSES.find((course) => course.id === id) ?? COURSES[0];
}

export function getCourseLessons(
  course: AcademicCourse,
): { module: AcademicModule; discipline: Discipline; lesson: AcademicLesson }[] {
  return course.modules.flatMap((module) =>
    module.disciplines.flatMap((discipline) =>
      discipline.lessons.map((lesson) => ({ module, discipline, lesson })),
    ),
  );
}

export function getCourseActivities(course: AcademicCourse) {
  return course.modules.flatMap((module) => module.disciplines.map((discipline) => discipline.activity));
}

export function getCourseProjects(course: AcademicCourse) {
  return course.modules.map((module) => module.project);
}

export function getCourseDisciplines(course: AcademicCourse): Discipline[] {
  return course.modules.flatMap((module) => module.disciplines);
}

export function getLessonIndex(course: AcademicCourse, lessonId: string): number {
  return getCourseLessons(course).findIndex((item) => item.lesson.id === lessonId);
}

export function getPassingScore(course: AcademicCourse): number {
  return Math.ceil(course.quiz.length * 0.75);
}

export interface CourseCompletion {
  lessonsDone: number;
  lessonsTotal: number;
  activitiesDone: number;
  activitiesTotal: number;
  projectsDone: number;
  projectsTotal: number;
  academicComplete: boolean;
  certificateEligible: boolean;
  overallPercent: number;
}

export function getCourseCompletion(
  course: AcademicCourse,
  progress: { completed: string[]; activities: string[]; projects: string[]; quizPassed: boolean },
): CourseCompletion {
  const lessons = getCourseLessons(course);
  const activities = getCourseActivities(course);
  const projects = getCourseProjects(course);
  const completed = new Set(progress.completed);
  const activityIds = new Set(progress.activities);
  const projectIds = new Set(progress.projects);
  const lessonsDone = lessons.filter(({ lesson }) => completed.has(lesson.id) || (lesson.legacyIds ?? []).some((id) => completed.has(id))).length;
  const activitiesDone = activities.filter((activity) => activityIds.has(activity.id)).length;
  const projectsDone = projects.filter((project) => projectIds.has(project.id)).length;
  const academicComplete =
    lessonsDone === lessons.length && activitiesDone === activities.length && projectsDone === projects.length;
  const requirements = lessons.length + activities.length + projects.length;
  const completedRequirements = lessonsDone + activitiesDone + projectsDone;
  return {
    lessonsDone,
    lessonsTotal: lessons.length,
    activitiesDone,
    activitiesTotal: activities.length,
    projectsDone,
    projectsTotal: projects.length,
    academicComplete,
    certificateEligible: academicComplete && progress.quizPassed,
    overallPercent: requirements ? Math.round((completedRequirements / requirements) * 100) : 0,
  };
}

export function isLessonCompleted(lesson: AcademicLesson, completed: string[]): boolean {
  return completed.includes(lesson.id) || (lesson.legacyIds ?? []).some((id) => completed.includes(id));
}

export const TOTAL_ARTICLES = COURSES.reduce((total, course) => total + getCourseLessons(course).length, 0);
export const TOTAL_LESSONS = TOTAL_ARTICLES;
export const TOTAL_DISCIPLINES = COURSES.reduce((total, course) => total + getCourseDisciplines(course).length, 0);
export const TOTAL_PROJECTS = COURSES.reduce((total, course) => total + getCourseProjects(course).length, 0);
