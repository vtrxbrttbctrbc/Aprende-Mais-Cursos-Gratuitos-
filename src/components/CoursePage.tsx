import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  FileQuestion,
  Library,
  Lock,
  Play,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { AcademicCourse } from "../data/academic";
import {
  getCourseActivities,
  getCourseCompletion,
  getCourseDisciplines,
  getCourseLessons,
  getCourseProjects,
  getPassingScore,
  isLessonCompleted,
} from "../data/catalog";
import { formatReference, getPublicationsForCourse } from "../data/library";
import { emptyProgress, type Progress } from "../lib/store";
import { CourseIcon, Logo, ProgressBar } from "./Shared";

interface Props {
  course: AcademicCourse;
  progress?: Progress;
  onBack: () => void;
  onOpenLesson: (lessonId: string) => void;
  onToggleActivity: (activityId: string) => void;
  onToggleProject: (projectId: string) => void;
  onOpenQuiz: () => void;
  onOpenCertificate: () => void;
  onLibrary: () => void;
}

export default function CoursePage({
  course,
  progress = emptyProgress(),
  onBack,
  onOpenLesson,
  onToggleActivity,
  onToggleProject,
  onOpenQuiz,
  onOpenCertificate,
  onLibrary,
}: Props) {
  const [openModules, setOpenModules] = useState<Set<string>>(() => new Set(course.modules[0] ? [course.modules[0].id] : []));
  const lessons = getCourseLessons(course);
  const disciplines = getCourseDisciplines(course);
  const activities = getCourseActivities(course);
  const projects = getCourseProjects(course);
  const completion = getCourseCompletion(course, progress);
  const publications = getPublicationsForCourse(course.id);
  const nextLesson = lessons.find((item) => !isLessonCompleted(item.lesson, progress.completed));
  const required = getPassingScore(course);

  function toggleModule(id: string) {
    setOpenModules((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-ink-950">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6">
          <button onClick={onBack} className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-gold-700"><ArrowLeft size={17} /> Painel</button>
          <button onClick={onBack} aria-label="Aprende+"><Logo /></button>
          <button onClick={onLibrary} className="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:border-gold-500 hover:text-gold-700"><Library size={16} /><span className="hidden sm:inline">Biblioteca</span></button>
        </div>
      </header>

      <section className="bg-ink-950 text-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-gold-300"><CourseIcon courseId={course.id} size={19} />{course.area} · {course.category}</div>
              <h1 className="mt-5 font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{course.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/65">{course.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">{[course.level, `${course.workload} de carga estimada`, `${course.modules.length} módulos`, `${disciplines.length} disciplinas`].map((item) => <span key={item} className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-cream/75">{item}</span>)}</div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <button onClick={() => nextLesson && onOpenLesson(nextLesson.lesson.id)} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-3.5 font-bold text-ink-950 transition hover:bg-gold-300"><Play size={18} className="fill-ink-950" />{completion.lessonsDone ? "Continuar aulas" : "Começar formação"}</button>
              <button onClick={onLibrary} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-bold text-cream transition hover:border-gold-400 hover:text-gold-300"><Library size={17} /> Fontes do curso</button>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[{ value: course.workloadHours, label: "horas estimadas" }, { value: course.modules.length, label: "módulos" }, { value: disciplines.length, label: "disciplinas" }, { value: lessons.length, label: "aulas" }, { value: projects.length, label: "projetos" }].map((item) => <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4"><p className="font-serif text-3xl font-bold text-gold-300">{item.value}</p><p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-cream/50">{item.label}</p></div>)}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Apresentação institucional</p>
              <h2 className="mt-3 font-serif text-3xl font-bold">Sobre esta formação</h2>
              <p className="mt-4 leading-[1.8] text-slate-600">{course.longDescription}</p>
              {course.id === "medicina" && <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-800"><ShieldCheck size={20} className="mt-0.5 shrink-0" /><span><strong>Segurança e limites:</strong> conteúdo de conhecimento técnico. Não habilita diagnóstico, prescrição ou substitui formação e acompanhamento profissional.</span></div>}
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-5"><h3 className="flex items-center gap-2 font-bold"><Target size={18} className="text-gold-600" /> Objetivos</h3><ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">{course.objectives.map((item) => <li key={item}>• {item}</li>)}</ul></div>
                <div className="rounded-2xl bg-slate-50 p-5"><h3 className="font-bold">Perfil profissional</h3><p className="mt-3 text-sm leading-relaxed text-slate-600">{course.professionalProfile}</p><h3 className="mt-5 font-bold">Pré-requisitos</h3><ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-600">{course.prerequisites.map((item) => <li key={item}>• {item}</li>)}</ul></div>
              </div>
              <div className="mt-5 rounded-2xl border border-slate-200 p-5"><h3 className="font-bold">Competências desenvolvidas</h3><div className="mt-3 flex flex-wrap gap-2">{course.competencies.map((item) => <span key={item} className="rounded-full bg-gold-400/10 px-3 py-1.5 text-xs font-semibold text-gold-800">{item}</span>)}</div></div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3"><BookOpen size={23} className="text-gold-600" /><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Grade curricular</p><h2 className="mt-1 font-serif text-3xl font-bold">Módulos, disciplinas e aulas</h2></div></div>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">{course.modules.length} módulos · {disciplines.length} disciplinas · {lessons.length} aulas · {activities.length} atividades · {projects.length} projetos. Abra um módulo para ver a sequência completa.</p>
              <div className="mt-6 space-y-4">
                {course.modules.map((module) => {
                  const open = openModules.has(module.id);
                  const done = module.lessons.filter((lesson) => isLessonCompleted(lesson, progress.completed)).length;
                  return <div key={module.id} className="overflow-hidden rounded-2xl border border-slate-200">
                    <button onClick={() => toggleModule(module.id)} className="flex w-full items-center gap-4 bg-slate-50 px-5 py-4 text-left transition hover:bg-slate-100"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-950 font-serif text-lg font-bold text-gold-300">{String(module.number).padStart(2, "0")}</span><span className="min-w-0 flex-1"><span className="block font-bold">{module.title}</span><span className="mt-1 block text-xs text-slate-500">{module.description}</span></span><span className="hidden text-xs font-bold text-slate-500 sm:block">{done}/{module.lessons.length} aulas</span><ChevronDown size={18} className={`shrink-0 text-gold-600 transition ${open ? "rotate-180" : ""}`} /></button>
                    {open && <div className="space-y-5 border-t border-slate-200 p-4 sm:p-5">
                      {module.caseStudy && <div className="rounded-xl border border-gold-200 bg-gold-400/5 p-4 text-sm leading-relaxed text-slate-600"><strong className="text-gold-800">Caso do módulo:</strong> {module.caseStudy}</div>}
                      {module.disciplines.map((discipline) => {
                        const activityDone = progress.activities.includes(discipline.activity.id);
                        return <div key={discipline.id} className="rounded-2xl border border-slate-200 p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-widest text-gold-700">Disciplina</p><h3 className="mt-1 font-bold">{discipline.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">{discipline.description}</p></div><span className={`rounded-full px-3 py-1 text-[11px] font-bold ${activityDone ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{activityDone ? "Atividade concluída" : "Atividade pendente"}</span></div><div className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200">{discipline.lessons.map((lesson) => { const done = isLessonCompleted(lesson, progress.completed); return <button key={lesson.id} onClick={() => onOpenLesson(lesson.id)} className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-50">{done ? <CheckCircle2 size={17} className="shrink-0 text-emerald-600" /> : <span className="h-4 w-4 shrink-0 rounded-full border border-slate-300" />}<span className={`flex-1 text-sm ${done ? "text-slate-500" : "text-slate-800"}`}>{lesson.title}</span><span className="flex items-center gap-1 text-xs text-slate-400"><Clock size={12} />{lesson.minutes} min</span><ChevronRight size={15} className="text-slate-400" /></button>; })}</div><div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-gold-200 bg-gold-400/5 p-4"><p className="text-[10px] font-bold uppercase tracking-widest text-gold-700">Atividade prática</p><h4 className="mt-1 text-sm font-bold">{discipline.activity.title}</h4><p className="mt-2 text-xs leading-relaxed text-slate-500">Entrega: {discipline.activity.deliverable} · {discipline.activity.minutes} min</p><button onClick={() => onToggleActivity(discipline.activity.id)} className={`mt-3 rounded-full px-4 py-2 text-xs font-bold ${activityDone ? "border border-emerald-300 text-emerald-700" : "bg-gold-400 text-ink-950 hover:bg-gold-300"}`}>{activityDone ? "Desfazer atividade" : "Concluir atividade"}</button></div><div className="rounded-xl border border-slate-200 p-4"><p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Avaliação formativa</p><h4 className="mt-1 text-sm font-bold">{discipline.assessment.title}</h4><ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-500">{discipline.assessment.criteria.map((criterion) => <li key={criterion}>• {criterion}</li>)}</ul></div></div></div>;
                      })}
                      <div className={`rounded-2xl border p-5 ${progress.projects.includes(module.project.id) ? "border-emerald-200 bg-emerald-50" : "border-gold-200 bg-gold-400/5"}`}><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-widest text-gold-700">Projeto de módulo</p><h3 className="mt-1 font-bold">{module.project.title}</h3></div><span className="text-xs text-slate-500">{module.project.minutes} min estimados</span></div><p className="mt-2 text-sm leading-relaxed text-slate-600">{module.project.brief}</p><div className="mt-3 grid gap-4 sm:grid-cols-2"><div><p className="text-xs font-bold">Entregáveis</p><ul className="mt-1 space-y-1 text-xs text-slate-500">{module.project.deliverables.map((item) => <li key={item}>• {item}</li>)}</ul></div><div><p className="text-xs font-bold">Critérios</p><ul className="mt-1 space-y-1 text-xs text-slate-500">{module.project.criteria.map((item) => <li key={item}>• {item}</li>)}</ul></div></div><button onClick={() => onToggleProject(module.project.id)} className={`mt-4 rounded-full px-5 py-2.5 text-sm font-bold ${progress.projects.includes(module.project.id) ? "border border-emerald-300 text-emerald-700" : "bg-gold-400 text-ink-950 hover:bg-gold-300"}`}>{progress.projects.includes(module.project.id) ? "Desfazer entrega" : "Concluir projeto"}</button></div>
                    </div>}
                  </div>;
                })}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"><div className="flex items-center gap-3"><Library size={23} className="text-gold-600" /><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Biblioteca académica</p><h2 className="mt-1 font-serif text-3xl font-bold">Publicações relacionadas</h2></div></div><p className="mt-3 text-sm text-slate-500">Fontes originais conectadas aos conteúdos deste curso.</p><div className="mt-5 space-y-4">{publications.map((publication) => <article key={publication.id} className="rounded-2xl border border-slate-200 p-5"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">{publication.type}</span><span className="text-xs font-semibold text-gold-700">{publication.year}</span></div><h3 className="mt-3 font-serif text-xl font-bold">{publication.title}</h3><p className="mt-2 text-sm text-slate-600">{publication.authors} · {publication.institution}</p><p className="mt-3 text-sm leading-relaxed text-slate-500">{publication.abstract}</p><a href={publication.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold-700 hover:text-gold-600">Abrir fonte original <ExternalLink size={15} /></a><details className="mt-3"><summary className="cursor-pointer text-xs font-bold text-slate-500">Referência padronizada</summary><p className="mt-2 text-xs leading-relaxed text-slate-500">{formatReference(publication)}</p></details></article>)}</div><button onClick={onLibrary} className="mt-5 text-sm font-bold text-gold-700">Abrir biblioteca acadêmica completa <ArrowRightIcon /></button></section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <section className="rounded-3xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><h2 className="font-serif text-2xl font-bold">Seu progresso</h2><span className="font-serif text-3xl font-bold text-gold-600">{completion.overallPercent}%</span></div><div className="mt-5 space-y-4"><ProgressBar value={completion.lessonsTotal ? Math.round(completion.lessonsDone / completion.lessonsTotal * 100) : 0} label={`Aulas ${completion.lessonsDone}/${completion.lessonsTotal}`} /><ProgressBar value={completion.activitiesTotal ? Math.round(completion.activitiesDone / completion.activitiesTotal * 100) : 0} label={`Atividades ${completion.activitiesDone}/${completion.activitiesTotal}`} /><ProgressBar value={completion.projectsTotal ? Math.round(completion.projectsDone / completion.projectsTotal * 100) : 0} label={`Projetos ${completion.projectsDone}/${completion.projectsTotal}`} /></div><div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600"><Clock size={17} className="mb-2 text-gold-600" /> Carga estimada: <strong>{course.workload}</strong>. O cálculo soma aulas, atividades, avaliações e projetos.</div></section>
            <section className="rounded-3xl border border-slate-200 bg-white p-6"><h2 className="font-serif text-2xl font-bold">Critérios de conclusão</h2><ul className="mt-4 space-y-3">{course.completionCriteria.map((item) => <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-gold-600" />{item}</li>)}</ul>{course.certificateNote && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">{course.certificateNote}</p>}</section>
            <section className="rounded-3xl border border-slate-200 bg-white p-6"><div className="flex items-center gap-2"><FileQuestion size={21} className="text-gold-600" /><h2 className="font-serif text-2xl font-bold">Avaliação e certificado</h2></div><p className="mt-3 text-sm leading-relaxed text-slate-500">{completion.academicComplete ? `${course.quiz.length} questões · mínimo de ${required} acertos.` : `Conclua todos os requisitos para liberar a avaliação. Faltam ${completion.lessonsTotal - completion.lessonsDone + completion.activitiesTotal - completion.activitiesDone + completion.projectsTotal - completion.projectsDone} itens.`}</p><button onClick={onOpenQuiz} disabled={!completion.academicComplete} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-5 py-3 text-sm font-bold text-ink-950 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400">{completion.academicComplete ? <FileQuestion size={17} /> : <Lock size={15} />}{completion.academicComplete ? "Fazer avaliação" : "Avaliação bloqueada"}</button><button onClick={onOpenCertificate} disabled={!completion.certificateEligible} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400">{completion.certificateEligible ? "Ver certificado" : "Certificado bloqueado"}</button></section>
            <section className="rounded-3xl bg-ink-950 p-6 text-cream"><h2 className="font-serif text-2xl font-bold">Metodologia</h2><ul className="mt-4 space-y-3">{(course.methodology ?? []).map((item) => <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-cream/65"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-gold-300" />{item}</li>)}</ul></section>
          </aside>
        </div>
      </main>
    </div>
  );
}

function ArrowRightIcon() {
  return <ChevronRight size={16} className="inline" />;
}
