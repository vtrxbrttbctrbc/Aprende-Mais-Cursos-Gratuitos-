import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Lightbulb,
  Library,
  Menu,
  Quote,
  X,
} from "lucide-react";
import type { AcademicCourse } from "../data/academic";
import { getCourseLessons, getLessonIndex, isLessonCompleted } from "../data/catalog";
import { formatReference, getPublication } from "../data/library";
import type { Block } from "../data/types";
import type { Progress } from "../lib/store";
import { Logo } from "./Shared";

interface Props {
  course: AcademicCourse;
  lessonId: string;
  progress: Progress;
  onSelectLesson: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onToggleActivity: (activityId: string) => void;
  onBack: () => void;
  onOpenLibrary: () => void;
}

function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "h": return <h3 className="mt-9 font-serif text-2xl font-bold text-ink-950">{block.text}</h3>;
    case "p": return <p className="mt-4 leading-[1.85] text-slate-700">{block.text}</p>;
    case "list": return <ul className="mt-4 space-y-2.5">{block.items.map((item, index) => <li key={index} className="flex items-start gap-3 leading-relaxed text-slate-700"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" /><span>{item}</span></li>)}</ul>;
    case "quote": return <blockquote className="mt-8 rounded-r-2xl border-l-4 border-gold-400 bg-gold-400/10 px-6 py-5"><Quote size={20} className="text-gold-600" /><p className="mt-2 font-serif text-xl italic leading-relaxed">{block.text}</p>{block.author && <cite className="mt-2 block text-sm not-italic text-slate-500">— {block.author}</cite>}</blockquote>;
    case "tip": return <div className="mt-8 flex items-start gap-4 rounded-2xl border border-gold-200 bg-gold-400/10 p-5"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-ink-950"><Lightbulb size={20} /></span><div><p className="text-xs font-bold uppercase tracking-widest text-gold-700">Orientação de estudo</p><p className="mt-1.5 leading-relaxed text-slate-700">{block.text}</p></div></div>;
    case "example": return <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-200 bg-slate-50 px-5 py-3"><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">{block.title}</p></div><pre className="slim-scroll overflow-x-auto whitespace-pre-wrap px-5 py-5 font-mono text-[13px] leading-[1.7] text-slate-700">{block.lines.join("\n")}</pre></div>;
  }
}

export default function Reader({ course, lessonId, progress, onSelectLesson, onToggleComplete, onToggleActivity, onBack, onOpenLibrary }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openModules, setOpenModules] = useState<Set<string>>(() => new Set(course.modules[0] ? [course.modules[0].id] : []));
  const lessons = getCourseLessons(course);
  const found = lessons.find((item) => item.lesson.id === lessonId);
  const index = getLessonIndex(course, lessonId);
  const previous = index > 0 ? lessons[index - 1] : null;
  const next = index < lessons.length - 1 ? lessons[index + 1] : null;
  const doneCount = lessons.filter((item) => isLessonCompleted(item.lesson, progress.completed)).length;

  useEffect(() => {
    if (found) {
      setOpenModules((current) => new Set(current).add(found.module.id));
      window.scrollTo({ top: 0 });
    }
  }, [lessonId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!found) return null;
  const { module, discipline, lesson } = found;
  const activity = discipline.activity;
  const activityDone = progress.activities.includes(activity.id);
  const isDone = isLessonCompleted(lesson, progress.completed);
  const referenceIds = Array.from(new Set([...(lesson.referenceIds ?? []), ...(course.referenceIds ?? [])]));
  const references = referenceIds.map(getPublication).filter((item): item is NonNullable<typeof item> => Boolean(item));

  function downloadNotes() {
    const text = `${course.title}\n${lesson.title}\n\n${lesson.blocks.map((block) => block.type === "list" ? block.items.join("\n") : block.type === "example" ? `${block.title}\n${block.lines.join("\n")}` : block.text).join("\n\n")}\n\nAtividade: ${activity.title}\nEntrega: ${activity.deliverable}`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${lesson.id}-notas.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const sidebar = <div className="flex h-full flex-col"><div className="border-b border-slate-200 px-5 py-5"><div className="flex items-center justify-between"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-700"><BookOpen size={15} /> Grade acadêmica</p><button className="lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Fechar menu"><X size={20} /></button></div><p className="mt-3 truncate text-sm font-bold">{course.shortTitle}</p><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-gold-400" style={{ width: `${lessons.length ? doneCount / lessons.length * 100 : 0}%` }} /></div><p className="mt-2 text-xs text-slate-500">{doneCount} de {lessons.length} aulas concluídas</p></div><div className="slim-scroll flex-1 overflow-y-auto px-3 py-3">{course.modules.map((moduleItem) => { const open = openModules.has(moduleItem.id); const moduleDone = moduleItem.lessons.filter((item) => isLessonCompleted(item, progress.completed)).length; return <div key={moduleItem.id} className="mb-1"><button onClick={() => setOpenModules((current) => { const nextModules = new Set(current); if (nextModules.has(moduleItem.id)) nextModules.delete(moduleItem.id); else nextModules.add(moduleItem.id); return nextModules; })} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-slate-50"><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-serif text-sm font-bold ${moduleDone === moduleItem.lessons.length ? "bg-emerald-100 text-emerald-700" : "bg-gold-400/15 text-gold-700"}`}>{moduleDone === moduleItem.lessons.length ? "✓" : String(moduleItem.number).padStart(2, "0")}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold">{moduleItem.title}</span><span className="block text-[11px] text-slate-400">{moduleDone}/{moduleItem.lessons.length} aulas</span></span><ChevronRight size={16} className={`shrink-0 text-slate-400 transition ${open ? "rotate-90" : ""}`} /></button>{open && <div className="ml-4 border-l border-slate-200 pl-3">{moduleItem.disciplines.map((disciplineItem) => <div key={disciplineItem.id} className="mb-3"><p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-gold-700">{disciplineItem.title}</p><ul>{disciplineItem.lessons.map((item) => { const active = item.id === lessonId; const done = isLessonCompleted(item, progress.completed); return <li key={item.id}><button onClick={() => { onSelectLesson(item.id); setSidebarOpen(false); }} className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition ${active ? "bg-gold-400/15 font-semibold text-gold-800" : "text-slate-600 hover:bg-slate-50"}`}>{done ? <CheckCircle2 size={16} className="shrink-0 text-emerald-600" /> : <span className="h-4 w-4 shrink-0 rounded-full border border-slate-300" />}<span className="truncate">{item.title}</span></button></li>; })}</ul></div>)}</div>}</div>; })}</div></div>;

  return (
    <div className="flex min-h-screen bg-[#f6f7fb] text-ink-950">
      <aside className="sticky top-0 hidden h-screen w-80 shrink-0 border-r border-slate-200 bg-white lg:block">{sidebar}</aside>
      {sidebarOpen && <div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-ink-950/50" onClick={() => setSidebarOpen(false)} /><aside className="absolute inset-y-0 left-0 w-80 max-w-[85vw] bg-white shadow-2xl">{sidebar}</aside></div>}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xl sm:px-6"><div className="flex items-center gap-3"><button onClick={onBack} className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-gold-700"><ArrowLeft size={17} /><span className="hidden sm:inline">Formação</span></button><span className="hidden h-5 w-px bg-slate-200 sm:block" /><button onClick={onBack} aria-label="Aprende+"><Logo /></button></div><div className="flex items-center gap-2"><button onClick={onOpenLibrary} className="hidden items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-600 hover:border-gold-500 hover:text-gold-700 sm:flex"><Library size={16} /> Biblioteca</button><button onClick={() => setSidebarOpen(true)} className="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-bold lg:hidden"><Menu size={17} /> Aulas</button></div></header>

        <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
          {course.id === "medicina" && <div className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-800"><strong>Limites da formação:</strong> conteúdo técnico de conhecimento. Não habilita diagnóstico, prescrição ou substituição de acompanhamento profissional.</div>}
          <div className="animate-fade-up" key={lesson.id}>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-400"><span className="rounded-full bg-gold-400/15 px-3 py-1 text-gold-700">Módulo {module.number} · {module.title}</span><span className="flex items-center gap-1.5"><Clock size={13} /> {lesson.minutes} min</span><span>Aula {index + 1} de {lessons.length}</span></div>
            <p className="mt-5 text-sm font-bold text-gold-700">{discipline.title}</p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">{lesson.title}</h1>
            <div className="mt-6 h-1 w-24 rounded-full bg-gold-400" />
            <div className="mt-2">{lesson.blocks.map((block, blockIndex) => <BlockRenderer key={blockIndex} block={block} />)}</div>

            <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-gold-700">Atividade prática · {discipline.title}</p><h2 className="mt-2 font-serif text-3xl font-bold">{activity.title}</h2></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${activityDone ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{activityDone ? "Concluída" : "Pendente"}</span></div><p className="mt-3 leading-relaxed text-slate-600">{activity.description}</p><div className="mt-5 grid gap-5 sm:grid-cols-2"><div><h3 className="text-sm font-bold">Orientações</h3><ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600">{activity.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}</ol></div><div><h3 className="text-sm font-bold">Entrega e critérios</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{activity.deliverable} · {activity.minutes} min estimados</p><ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-500">{activity.criteria.map((criterion) => <li key={criterion}>• {criterion}</li>)}</ul></div></div><button onClick={() => onToggleActivity(activity.id)} className={`mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl py-4 text-base font-bold transition ${activityDone ? "border border-emerald-300 bg-emerald-50 text-emerald-700" : "bg-gold-400 text-ink-950 hover:bg-gold-300"}`}>{activityDone ? <><CheckCircle2 size={20} /> Atividade concluída — desfazer</> : <><CheckCircle2 size={20} /> Concluir atividade prática</>}</button></section>

            <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6"><div className="flex items-center gap-2"><Library size={20} className="text-gold-600" /><h2 className="font-serif text-2xl font-bold">Fontes e materiais complementares</h2></div><div className="mt-4 space-y-3">{references.map((publication) => <div key={publication.id} className="rounded-2xl border border-slate-200 p-4"><p className="text-sm font-bold">{publication.title}</p><p className="mt-1 text-xs text-slate-500">{publication.authors} · {publication.institution} · {publication.year}</p><a href={publication.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-gold-700">Abrir fonte original <ExternalLink size={14} /></a><details className="mt-2"><summary className="cursor-pointer text-xs font-bold text-slate-500">Referência</summary><p className="mt-2 text-xs leading-relaxed text-slate-500">{formatReference(publication)}</p></details></div>)}</div><button onClick={onOpenLibrary} className="mt-4 text-sm font-bold text-gold-700">Abrir biblioteca completa</button></section>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row"><button onClick={() => onToggleComplete(lesson.id)} className={`flex flex-1 items-center justify-center gap-2.5 rounded-2xl py-4 text-base font-bold transition ${isDone ? "border border-emerald-300 bg-emerald-50 text-emerald-700" : "bg-gold-400 text-ink-950 hover:bg-gold-300"}`}>{isDone ? <><CheckCircle2 size={20} /> Aula concluída — desfazer</> : <><CheckCircle2 size={20} /> Marcar aula como concluída</>}</button><button onClick={downloadNotes} className="flex items-center justify-center gap-2 rounded-2xl border border-slate-300 px-5 py-4 text-sm font-bold text-slate-600 hover:border-gold-500 hover:text-gold-700"><Download size={18} /> Baixar notas</button></div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">{previous ? <button onClick={() => onSelectLesson(previous.lesson.id)} className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-gold-400"><span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-400"><ChevronLeft size={14} /> Anterior</span><span className="mt-1.5 block font-bold">{previous.lesson.title}</span></button> : <div />}{next ? <button onClick={() => onSelectLesson(next.lesson.id)} className="rounded-2xl border border-slate-200 bg-white p-5 text-right transition hover:border-gold-400"><span className="flex items-center justify-end gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-400">Próxima <ChevronRight size={14} /></span><span className="mt-1.5 block font-bold">{next.lesson.title}</span></button> : <div className="rounded-2xl border border-gold-200 bg-gold-400/10 p-5 text-right"><span className="text-xs font-bold uppercase tracking-widest text-gold-700">Última aula</span><p className="mt-1.5 text-sm font-bold">Volte à formação para concluir projetos e avaliação.</p></div>}</div>
          </div>
        </article>
      </div>
    </div>
  );
}
