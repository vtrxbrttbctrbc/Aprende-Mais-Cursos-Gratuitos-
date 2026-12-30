import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Download,
  ExternalLink,
  FileJson,
  Library as LibraryIcon,
  Search,
  ShieldCheck,
} from "lucide-react";
import { COURSES, getCourseById } from "../data/catalog";
import { PUBLICATIONS, formatReference, type Publication } from "../data/library";
import type { User } from "../lib/store";
import { CourseIcon, Logo } from "./Shared";

const SAVED_KEY = "aprende_plus_saved_references";

function readSaved(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function downloadFile(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
}

interface Props {
  user: User | null;
  onBack: () => void;
  onDashboard: () => void;
  onCourse: (courseId: string) => void;
}

export default function Library({ user, onBack, onDashboard, onCourse }: Props) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("Todas");
  const [type, setType] = useState("Todos os tipos");
  const [savedOnly, setSavedOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>(readSaved);

  const areas = useMemo(() => ["Todas", ...Array.from(new Set(PUBLICATIONS.map((item) => item.area)))], []);
  const types = useMemo(() => ["Todos os tipos", ...Array.from(new Set(PUBLICATIONS.map((item) => item.type)))], []);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return PUBLICATIONS.filter((item) => {
      const matchesTerm = !term || `${item.title} ${item.authors} ${item.institution} ${item.field} ${item.abstract}`.toLowerCase().includes(term);
      const matchesArea = area === "Todas" || item.area === area;
      const matchesType = type === "Todos os tipos" || item.type === type;
      const matchesSaved = !savedOnly || saved.includes(item.id);
      const matchesFeatured = !featuredOnly || Boolean(item.featured) || item.year >= 2024;
      return matchesTerm && matchesArea && matchesType && matchesSaved && matchesFeatured;
    }).sort((a, b) => b.year - a.year);
  }, [area, featuredOnly, query, saved, savedOnly, type]);

  function toggleSaved(id: string) {
    setSaved((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      return next;
    });
  }

  function exportReferences() {
    const records = PUBLICATIONS.filter((item) => saved.includes(item.id)).map((item) => ({
      autores: item.authors,
      ano: item.year,
      titulo: item.title,
      instituicao: item.institution,
      tipo: item.type,
      doi: item.doi ?? null,
      fonte_original: item.url,
    }));
    downloadFile("aprende-referencias.json", JSON.stringify(records, null, 2), "application/json");
  }

  function exportCatalog() {
    const catalog = COURSES.map((course) => ({
      id: course.id,
      area: course.area,
      categoria: course.category,
      titulo: course.title,
      carga_horaria: course.workloadHours,
      modulos: course.modules.map((module) => ({
        numero: module.number,
        titulo: module.title,
        disciplines: module.disciplines.map((discipline) => ({
          titulo: discipline.title,
          aulas: discipline.lessons.map((lesson) => ({ titulo: lesson.title, minutos: lesson.minutes })),
          atividade: discipline.activity.title,
          avaliacao: discipline.assessment.title,
        })),
        projeto: module.project.title,
      })),
    }));
    downloadFile("aprende-catalogo-academico.json", JSON.stringify(catalog, null, 2), "application/json");
  }

  const paths = [
    { title: "Audiovisual e Narrativa", description: "Roteiro, direção visual, dublagem, animação e fotografia para construção de repertório audiovisual.", ids: ["roteiro", "direcao-visual", "dublagem", "animacao", "fotografia"] },
    { title: "Saúde e Prática Segura", description: "Fundamentos de semiologia, comunicação, prevenção e segurança do paciente.", ids: ["medicina"] },
    { title: "Tecnologia e Dados", description: "Desenvolvimento web, acessibilidade, análise de dados e visualização.", ids: ["web", "dados"] },
  ];

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-ink-950">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl"><div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6"><button onClick={onBack} className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-gold-700"><ArrowLeft size={17} /> Voltar</button><button onClick={onBack} aria-label="Aprende+"><Logo /></button>{user ? <button onClick={onDashboard} className="rounded-full bg-ink-950 px-4 py-2 text-sm font-bold text-white">Meu painel</button> : <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Centro de Pesquisa</span>}</div></header>

      <section className="bg-ink-950 text-cream"><div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16"><div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><div className="max-w-3xl"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-300"><LibraryIcon size={17} /> Biblioteca Acadêmica · Centro de Pesquisa</p><h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl lg:text-6xl">Fontes para estudar, pesquisar e aplicar.</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/65">Artigos, revisões, manuals e diretrizes conectados às formações. Cada registro traz autores, instituição, ano, resumo e acesso à fonte original.</p></div><div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5"><p className="font-serif text-4xl font-bold text-gold-300">{PUBLICATIONS.length}</p><p className="mt-1 text-xs uppercase tracking-wider text-cream/50">publicações verificadas</p></div></div><div className="mt-8 flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-sm leading-relaxed text-emerald-100/75"><ShieldCheck size={19} className="mt-0.5 shrink-0" /><span>Metadados conferidos nas páginas originais. Os resumos são sínteses editoriais em português; consulte sempre o documento integral e suas referências.</span></div></div></section>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6"><div className="grid gap-4 lg:grid-cols-[1fr_220px_220px]"><div className="relative"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar título, autor, instituição ou campo" className="w-full rounded-full border border-slate-300 py-3 pl-11 pr-4 text-sm outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-200" aria-label="Buscar publicações" /></div><select value={area} onChange={(event) => setArea(event.target.value)} className="rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-semibold outline-none focus:border-gold-500" aria-label="Filtrar por área">{areas.map((item) => <option key={item}>{item}</option>)}</select><select value={type} onChange={(event) => setType(event.target.value)} className="rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-semibold outline-none focus:border-gold-500" aria-label="Filtrar por tipo">{types.map((item) => <option key={item}>{item}</option>)}</select></div><div className="mt-4 flex flex-wrap items-center gap-2"><button onClick={() => setFeaturedOnly(!featuredOnly)} className={`rounded-full px-4 py-2 text-xs font-bold ${featuredOnly ? "bg-ink-950 text-white" : "border border-slate-300 text-slate-600"}`}>Destaques e recentes</button><button onClick={() => setSavedOnly(!savedOnly)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${savedOnly ? "bg-gold-400 text-ink-950" : "border border-slate-300 text-slate-600"}`}><Bookmark size={14} /> Minhas referências ({saved.length})</button><button onClick={exportReferences} disabled={!saved.length} className="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"><Download size={14} /> Exportar salvas</button><span className="ml-auto text-xs text-slate-400">{filtered.length} resultados</span></div></section>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {filtered.map((publication) => <PublicationCard key={publication.id} publication={publication} saved={saved.includes(publication.id)} onToggleSaved={() => toggleSaved(publication.id)} onCourse={onCourse} />)}
        </div>
        {!filtered.length && <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center"><LibraryIcon size={32} className="mx-auto text-slate-300" /><h2 className="mt-4 font-serif text-2xl font-bold">Nenhuma publicação encontrada</h2><p className="mt-2 text-sm text-slate-500">Ajuste a busca, a área ou os filtros selecionados.</p><button onClick={() => { setQuery(""); setArea("Todas"); setType("Todos os tipos"); setSavedOnly(false); setFeaturedOnly(false); }} className="mt-5 rounded-full bg-gold-400 px-5 py-2.5 text-sm font-bold">Limpar filtros</button></div>}

        <section className="mt-14"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Trilhas de aprendizagem</p><h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Conecte estudos e pesquisa</h2><p className="mt-3 text-sm leading-relaxed text-slate-500">Comece por uma trilha e utilize as publicações como material complementar.</p></div><div className="mt-6 grid gap-5 md:grid-cols-3">{paths.map((path) => <article key={path.title} className="rounded-3xl border border-slate-200 bg-white p-6"><h3 className="font-serif text-2xl font-bold">{path.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-500">{path.description}</p><div className="mt-5 space-y-2">{path.ids.map((id) => { const course = getCourseById(id); return <button key={id} onClick={() => onCourse(id)} className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 text-left transition hover:border-gold-400 hover:bg-gold-400/5"><CourseIcon courseId={id} size={19} /><span className="flex-1 text-sm font-bold">{course.shortTitle}</span><ArrowRight size={15} className="text-gold-600" /></button>; })}</div></article>)}</div></section>

        <section className="mt-12 rounded-3xl bg-ink-950 p-6 text-cream sm:p-8"><div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"><div className="max-w-2xl"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-300"><FileJson size={17} /> Gestão acadêmica</p><h2 className="mt-3 font-serif text-3xl font-bold">Conteúdo organizado e exportável</h2><p className="mt-3 text-sm leading-relaxed text-cream/60">Exporte a estrutura curricular em JSON para arquivo, revisão ou integração institucional. As referências salvas podem ser exportadas separadamente.</p></div><button onClick={exportCatalog} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-3.5 font-bold text-ink-950 transition hover:bg-gold-300"><Download size={18} /> Exportar catálogo</button></div></section>
      </main>
    </div>
  );
}

function PublicationCard({ publication, saved, onToggleSaved, onCourse }: { publication: Publication; saved: boolean; onToggleSaved: () => void; onCourse: (courseId: string) => void }) {
  return <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-gold-400"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">{publication.type}</span><span className="rounded-full bg-gold-400/10 px-3 py-1 text-[10px] font-bold text-gold-700">{publication.year}</span>{publication.featured && <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-700">Destaque</span>}</div><h2 className="mt-4 font-serif text-2xl font-bold leading-tight">{publication.title}</h2><p className="mt-3 text-sm font-semibold text-slate-700">{publication.authors}</p><p className="mt-1 text-xs text-slate-500">{publication.institution}</p><div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold text-slate-500"><span className="rounded-full bg-slate-50 px-3 py-1">{publication.area}</span><span className="rounded-full bg-slate-50 px-3 py-1">{publication.field}</span></div><p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{publication.abstract}</p><details className="mt-4 rounded-xl bg-slate-50 p-3"><summary className="cursor-pointer text-xs font-bold text-slate-600">Referência padronizada</summary><p className="mt-2 text-xs leading-relaxed text-slate-500">{formatReference(publication)}</p></details><div className="mt-5 flex flex-wrap items-center gap-3"><a href={publication.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-ink-800">Fonte original <ExternalLink size={14} /></a><button onClick={onToggleSaved} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold ${saved ? "border-gold-500 bg-gold-400/10 text-gold-800" : "border-slate-300 text-slate-600 hover:border-gold-500"}`}><Bookmark size={14} className={saved ? "fill-gold-400" : ""} />{saved ? "Salva" : "Salvar"}</button></div><div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">{publication.courseIds.map((id) => <button key={id} onClick={() => onCourse(id)} className="text-xs font-bold text-gold-700 hover:text-gold-600">Ver {getCourseById(id).shortTitle} <ArrowRight size={12} className="inline" /></button>)}</div></article>;
}
