import { useMemo } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  History,
  Library,
  LogOut,
  Play,
  Sparkles,
} from "lucide-react";
import {
  COURSES,
  getCourseCompletion,
  getCourseLessons,
  isLessonCompleted,
} from "../data/catalog";
import { emptyProgress, type Progress, type User } from "../lib/store";
import { CourseIcon, Logo, ProgressBar } from "./Shared";

interface Props {
  user: User;
  progressByCourse: Record<string, Progress>;
  onOpenCourse: (courseId: string) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenLibrary: () => void;
  onOpenCertificate: (courseId: string) => void;
  onLogout: () => void;
  onHome: () => void;
}

export default function Dashboard({ user, progressByCourse, onOpenCourse, onOpenLesson, onOpenLibrary, onOpenCertificate, onLogout, onHome }: Props) {
  const firstName = user.name.split(" ")[0];
  const rows = useMemo(() => COURSES.map((course) => {
    const progress = progressByCourse[course.id] ?? emptyProgress();
    const completion = getCourseCompletion(course, progress);
    const lessons = getCourseLessons(course);
    const next = lessons.find((item) => !isLessonCompleted(item.lesson, progress.completed));
    const minutes = lessons.filter((item) => isLessonCompleted(item.lesson, progress.completed)).reduce((sum, item) => sum + item.lesson.minutes, 0);
    return { course, progress, completion, next, minutes };
  }), [progressByCourse]);
  const certificates = rows.filter((row) => row.completion.certificateEligible);
  const completedLessons = rows.reduce((sum, row) => sum + row.completion.lessonsDone, 0);
  const totalMinutes = rows.reduce((sum, row) => sum + row.minutes, 0);
  const active = rows.find((row) => row.next) ?? rows[0];

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-ink-950">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl"><div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6"><button onClick={onHome} aria-label="Aprende+"><Logo /></button><nav className="hidden items-center gap-5 md:flex"><button onClick={onHome} className="text-sm font-bold text-slate-600 hover:text-gold-700">Início</button><button onClick={onOpenLibrary} className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-gold-700"><Library size={16} /> Biblioteca</button><a href="#historico" className="text-sm font-bold text-slate-600 hover:text-gold-700">Histórico</a></nav><div className="flex items-center gap-2"><span className="hidden h-9 w-9 items-center justify-center rounded-full bg-gold-400/20 font-serif text-lg font-bold text-gold-700 sm:flex">{user.name.charAt(0).toUpperCase()}</span><span className="hidden max-w-32 truncate text-sm font-bold lg:block">{user.name}</span><button onClick={onLogout} className="rounded-full border border-slate-300 p-2.5 text-slate-500 transition hover:border-red-300 hover:text-red-600" aria-label="Sair"><LogOut size={17} /></button></div></div></header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <section className="overflow-hidden rounded-[28px] bg-ink-950 p-6 text-cream sm:p-9"><div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between"><div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-300"><Sparkles size={15} /> Painel do aluno</p><h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">Olá, {firstName}!</h1><p className="mt-3 max-w-2xl leading-relaxed text-cream/65">Acompanhe suas formações, continue de onde parou e consulte seu histórico acadêmico.</p></div><button onClick={onOpenLibrary} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-cream transition hover:border-gold-400 hover:text-gold-300"><Library size={17} /> Explorar biblioteca</button></div><div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">{[{ value: COURSES.length, label: "formações disponíveis" }, { value: completedLessons, label: "aulas concluídas" }, { value: Math.round(totalMinutes / 60), label: "horas de estudo" }, { value: certificates.length, label: "certificados" }].map((item) => <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4"><p className="font-serif text-3xl font-bold text-gold-300">{item.value}</p><p className="mt-1 text-[11px] uppercase tracking-wider text-cream/50">{item.label}</p></div>)}</div></section>

        {active?.next && <section className="mt-6 flex flex-col gap-4 rounded-3xl border border-gold-200 bg-gold-400/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div className="flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-400 text-ink-950"><Play size={21} className="fill-ink-950" /></span><div><p className="text-xs font-bold uppercase tracking-widest text-gold-700">Continuar de onde parou</p><h2 className="mt-1 font-serif text-2xl font-bold">{active.next.lesson.title}</h2><p className="mt-1 text-sm text-slate-600">{active.course.shortTitle} · {active.next.discipline.title} · {active.next.lesson.minutes} min</p></div></div><button onClick={() => onOpenLesson(active.next!.lesson.id)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink-950 px-5 py-3 text-sm font-bold text-white">Abrir aula <ArrowRight size={16} /></button></section>}

        <section className="mt-10"><div className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Minhas formações</p><h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">Sua jornada acadêmica</h2></div><span className="hidden text-xs text-slate-400 sm:block">Progresso salvo neste navegador</span></div><div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">{rows.map(({ course, completion, next }) => <article key={course.id} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-gold-400"><div className="flex items-start justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink-950 text-gold-300"><CourseIcon courseId={course.id} size={22} /></span>{completion.certificateEligible ? <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-700">Concluído</span> : <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-500">{course.level}</span>}</div><p className="mt-4 text-[10px] font-bold uppercase tracking-widest text-gold-700">{course.area}</p><h3 className="mt-1 font-serif text-2xl font-bold leading-tight">{course.shortTitle}</h3><p className="mt-2 text-xs leading-relaxed text-slate-500">{course.modules.length} módulos · {getCourseLessons(course).length} aulas · {course.workload}</p><div className="mt-5"><ProgressBar value={completion.overallPercent} label={`${completion.overallPercent}% dos requisitos`} /></div><div className="mt-4 flex items-center justify-between text-xs text-slate-500"><span>{completion.lessonsDone}/{completion.lessonsTotal} aulas</span><span>{completion.activitiesDone + completion.projectsDone}/{completion.activitiesTotal + completion.projectsTotal} práticas</span></div><div className="mt-5 flex gap-2"><button onClick={() => onOpenCourse(course.id)} className="flex-1 rounded-full bg-ink-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-ink-800">{completion.lessonsDone ? "Abrir formação" : "Começar"}</button>{next ? <button onClick={() => onOpenLesson(next.lesson.id)} className="rounded-full border border-slate-300 p-2.5 text-slate-600 hover:border-gold-500 hover:text-gold-700" aria-label={`Continuar ${course.shortTitle}`}><Play size={16} /></button> : completion.certificateEligible ? <button onClick={() => onOpenCertificate(course.id)} className="rounded-full border border-gold-400 p-2.5 text-gold-700" aria-label={`Ver certificado de ${course.shortTitle}`}><Award size={16} /></button> : null}</div></article>)}</div></section>

        <section id="historico" className="mt-12 scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"><div className="flex items-center gap-3"><History size={23} className="text-gold-600" /><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Histórico acadêmico</p><h2 className="mt-1 font-serif text-3xl font-bold">Atividades e certificados</h2></div></div>{rows.some((row) => row.completion.lessonsDone > 0 || row.completion.certificateEligible) ? <div className="mt-6 space-y-3">{rows.filter((row) => row.completion.lessonsDone > 0 || row.completion.certificateEligible).map(({ course, progress, completion }) => <div key={course.id} className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${completion.certificateEligible ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{completion.certificateEligible ? <Award size={20} /> : <BookOpen size={20} />}</span><div className="min-w-0 flex-1"><p className="font-bold">{course.shortTitle}</p><p className="mt-1 text-xs text-slate-500">{completion.certificateEligible ? `Certificado ${progress.certificateCode ?? "emitido"} · ${completion.lessonsDone} aulas concluídas` : `${completion.overallPercent}% concluído · ${completion.lessonsDone} de ${completion.lessonsTotal} aulas`}</p></div>{completion.certificateEligible ? <button onClick={() => onOpenCertificate(course.id)} className="rounded-full bg-gold-400 px-4 py-2 text-xs font-bold text-ink-950">Ver certificado</button> : <button onClick={() => onOpenCourse(course.id)} className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold text-slate-600">Continuar</button>}</div>)}</div> : <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center"><CheckCircle2 size={28} className="mx-auto text-slate-300" /><p className="mt-3 font-bold">Seu histórico começa na primeira aula.</p><p className="mt-1 text-sm text-slate-500">Escolha uma formação acima para registrar seu progresso.</p></div>}</section>

        <section className="mt-8 grid gap-5 md:grid-cols-3"><div className="rounded-3xl border border-slate-200 bg-white p-6"><Clock size={22} className="text-gold-600" /><h3 className="mt-4 font-serif text-2xl font-bold">Carga transparente</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">As horas são calculadas pelas aulas, atividades, avaliações e projetos de cada formação.</p></div><div className="rounded-3xl border border-slate-200 bg-white p-6"><Library size={22} className="text-gold-600" /><h3 className="mt-4 font-serif text-2xl font-bold">Fontes conectadas</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">Consulte artigos, manuals e diretrizes relacionados a cada disciplina na biblioteca.</p></div><div className="rounded-3xl border border-slate-200 bg-white p-6"><Award size={22} className="text-gold-600" /><h3 className="mt-4 font-serif text-2xl font-bold">Certificado com limites</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">O documento indica carga, data, código e a natureza de formação continuada.</p></div></section>
      </main>
    </div>
  );
}
