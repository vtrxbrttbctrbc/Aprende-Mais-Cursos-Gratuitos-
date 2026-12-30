import { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Library,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { COURSES, TOTAL_DISCIPLINES, TOTAL_LESSONS, TOTAL_PROJECTS, getCourseDisciplines, getCourseLessons } from "../data/catalog";
import { PUBLICATIONS } from "../data/library";
import type { User } from "../lib/store";
import { CourseIcon, Logo } from "./Shared";

interface Props {
  user: User | null;
  onRegister: (courseId?: string) => void;
  onLogin: () => void;
  onDashboard: (courseId?: string) => void;
  onCourse: (courseId: string) => void;
  onLibrary: () => void;
}

const areas = ["Todos", "Audiovisual", "Artes Visuais", "Saúde", "Tecnologia"];

export default function Landing({ user, onRegister, onLogin, onDashboard, onCourse, onLibrary }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("Todos");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredCourses = useMemo(() => {
    const term = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesArea = area === "Todos" || (area === "Audiovisual" ? ["roteiro", "dublagem", "animacao", "fotografia", "direcao-visual"].includes(course.id) : area === "Artes Visuais" ? course.id === "desenho" : area === "Saúde" ? course.id === "medicina" : area === "Tecnologia" ? ["web", "dados"].includes(course.id) : true);
      const matchesTerm = !term || `${course.name} ${course.category} ${course.description}`.toLowerCase().includes(term);
      return matchesArea && matchesTerm;
    });
  }, [area, query]);

  const openCourse = (courseId: string) => {
    if (user) onCourse(courseId);
    else onRegister(courseId);
  };

  const nav = [
    { label: "Cursos", href: "#cursos" },
    { label: "Biblioteca", action: onLibrary },
    { label: "Metodologia", href: "#metodologia" },
    { label: "Certificação", href: "#certificacao" },
  ];

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-ink-950">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6">
          <a href="#inicio" aria-label="Aprende+ início"><Logo /></a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
            {nav.map((item) => item.href ? (
              <a key={item.label} href={item.href} className="text-sm font-semibold text-slate-600 transition hover:text-gold-600">{item.label}</a>
            ) : (
              <button key={item.label} onClick={item.action} className="text-sm font-semibold text-slate-600 transition hover:text-gold-600">{item.label}</button>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            {user ? (
              <button onClick={() => onDashboard()} className="rounded-full bg-ink-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-ink-800"> Meu painel </button>
            ) : (
              <><button onClick={onLogin} className="px-3 py-2 text-sm font-bold text-slate-600 hover:text-gold-600">Entrar</button><button onClick={() => onRegister()} className="rounded-full bg-gold-400 px-5 py-2.5 text-sm font-bold text-ink-950 transition hover:bg-gold-300">Criar conta grátis</button></>
            )}
          </div>
          <button className="rounded-lg p-2 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
        </div>
        {menuOpen && <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"><div className="flex flex-col gap-2">{nav.map((item) => item.href ? <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700">{item.label}</a> : <button key={item.label} onClick={() => { item.action?.(); setMenuOpen(false); }} className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-700">{item.label}</button>)}<button onClick={() => user ? onDashboard() : onRegister()} className="mt-2 rounded-full bg-gold-400 px-5 py-3 text-sm font-bold">{user ? "Meu painel" : "Criar conta grátis"}</button></div></div>}
      </header>

      <main>
        <section id="inicio" className="relative overflow-hidden border-b border-slate-200 bg-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-gold-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-700"><Sparkles size={14} /> Educação continuada · online · gratuita</span>
              <h1 className="mt-6 max-w-3xl font-serif text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">Conhecimento técnico para construir o seu <span className="text-gold-600">próximo passo.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">Conteúdo acadêmico com hierarquia clara, prática orientada, projetos e biblioteca de fontes verificáveis. Estude no seu ritmo e acompanhe cada conquista.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#cursos" className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-7 py-3.5 font-bold text-white transition hover:bg-ink-800">Explorar cursos <ArrowRight size={18} /></a>
                <button onClick={onLibrary} className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 font-bold text-ink-950 transition hover:border-gold-500 hover:text-gold-700"><Library size={18} /> Biblioteca acadêmica</button>
              </div>
              <div className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-slate-200 pt-7 sm:grid-cols-4">
                {[{ value: COURSES.length, label: "formações" }, { value: TOTAL_LESSONS, label: "aulas" }, { value: TOTAL_DISCIPLINES, label: "disciplinas" }, { value: PUBLICATIONS.length, label: "fontes" }].map((item) => <div key={item.label}><p className="font-serif text-3xl font-bold text-ink-950">{item.value}</p><p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{item.label}</p></div>)}
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="rounded-[28px] border border-slate-200 bg-[#fbfcfE] p-6 shadow-[0_24px_80px_-30px_rgba(15,23,42,0.25)] sm:p-8">
                <div className="flex items-center justify-between"><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Trilha em destaque</p><span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">Disponível agora</span></div>
                <div className="mt-6 flex items-start gap-4"><span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink-950 text-gold-300"><CourseIcon courseId="roteiro" size={28} /></span><div><p className="text-xs font-bold uppercase tracking-widest text-slate-400">Artes do Audiovisual</p><h2 className="mt-1 font-serif text-2xl font-bold">Roteiro para Cinema e Audiovisual</h2></div></div>
                <p className="mt-5 text-sm leading-relaxed text-slate-600">Desenvolvimento narrativo, serialidade, personagens, linguagem visual e pacote técnico de entrega.</p>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">{[{ v: "6", l: "módulos" }, { v: "54", l: "aulas" }, { v: "163 h", l: "carga" }].map((item) => <div key={item.l} className="rounded-2xl border border-slate-200 bg-white p-3"><p className="font-serif text-xl font-bold">{item.v}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">{item.l}</p></div>)}</div>
                <button onClick={() => openCourse("roteiro")} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-5 py-3.5 font-bold text-ink-950 transition hover:bg-gold-300">Ver formação <ArrowRight size={17} /></button>
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:block"><p className="flex items-center gap-2 text-xs font-bold text-emerald-700"><CheckCircle2 size={16} /> Progresso salvo automaticamente</p></div>
            </div>
          </div>
        </section>

        <section id="cursos" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">Catálogo institucional</p><h2 className="mt-3 font-serif text-4xl font-bold tracking-tight sm:text-5xl">Encontre a sua próxima formação</h2><p className="mt-4 leading-relaxed text-slate-600">{COURSES.length} trilhas com disciplinas, aulas, atividades, projetos e avaliação. Cada carga horária é calculada pelo conteúdo.</p></div><div className="relative w-full max-w-sm"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar curso, área ou tema" className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200" aria-label="Buscar curso" /></div></div>
            <div className="mt-7 flex flex-wrap gap-2">{areas.map((item) => <button key={item} onClick={() => setArea(item)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${area === item ? "bg-ink-950 text-white" : "border border-slate-300 bg-white text-slate-600 hover:border-gold-500"}`}>{item}</button>)}</div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {filteredCourses.map((course) => {
                const lessons = getCourseLessons(course).length;
                const disciplines = getCourseDisciplines(course).length;
                return <article key={course.id} className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-gold-400 hover:shadow-lg"><div className="flex items-start justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-950 text-gold-300"><CourseIcon courseId={course.id} /></span><span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">{course.level}</span></div><p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-700">{course.area}</p><h3 className="mt-2 font-serif text-2xl font-bold leading-tight">{course.name}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{course.description}</p><div className="mt-5 space-y-2 text-xs text-slate-500"><p className="flex items-center gap-2"><BookOpen size={15} className="text-gold-600" />{lessons} aulas · {disciplines} disciplinas</p><p className="flex items-center gap-2"><Clock size={15} className="text-gold-600" />{course.workload} · {course.modules.length} módulos</p></div><button onClick={() => openCourse(course.id)} className="mt-6 flex items-center justify-center gap-2 rounded-full border border-ink-950 px-5 py-3 text-sm font-bold text-ink-950 transition group-hover:bg-ink-950 group-hover:text-white">Ver formação <ArrowRight size={16} /></button></article>;
              })}
            </div>
            {filteredCourses.length === 0 && <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">Nenhum curso encontrado. Tente outro termo ou área.</div>}
          </div>
        </section>

        <section id="metodologia" className="scroll-mt-24 border-y border-slate-200 bg-ink-950 px-4 py-16 text-cream sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Metodologia transparente</p><h2 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">Da teoria à entrega, com evidência.</h2><p className="mt-4 leading-relaxed text-cream/65">A hierarquia preserva a sequência Area → Categoria → Curso → Módulos → Disciplinas → Aulas → Atividades → Avaliações.</p></div><div className="mt-10 grid gap-5 md:grid-cols-3">{[
            { icon: BookOpen, title: "Estude com objetivo", text: "Cada disciplina apresenta objetivos, conceito, aplicação e uma prática com entrega definida." },
            { icon: ShieldCheck, title: "Pratique com segurança", text: "Casos, projetos e critérios orientam a aplicação. Conteúdos de saúde têm limites profissionais explícitos." },
            { icon: Award, title: "Comprove sua jornada", text: "A avaliação final e os projetos liberam um certificado com carga, data, código e limites da formação." },
          ].map((item) => <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-400/10 text-gold-300"><item.icon size={24} /></span><h3 className="mt-5 font-serif text-2xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-cream/60">{item.text}</p></div>)}</div><div className="mt-10 grid gap-4 sm:grid-cols-3">{[{ v: TOTAL_PROJECTS, l: "projetos práticos" }, { v: "75%", l: "acerto mínimo" }, { v: "100%", l: "online e gratuito" }].map((item) => <div key={item.l} className="rounded-2xl border border-white/10 p-5"><p className="font-serif text-3xl font-bold text-gold-300">{item.v}</p><p className="mt-1 text-xs uppercase tracking-wider text-cream/50">{item.l}</p></div>)}</div></div>
        </section>

        <section id="certificacao" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24"><div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">Certificação clara</p><h2 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">Seu histórico, com carga e limites.</h2><p className="mt-5 leading-relaxed text-slate-600">O certificado registra o nome do cadastro, a formação concluída, a carga estimada, a data e um código. Ele não se apresenta como graduação ou habilitação profissional não autorizada.</p><div className="mt-7 space-y-3">{["Aulas, atividades e projetos concluídos", "Avaliação final com pelo menos 75% de acertos", "Impressão ou salvamento em PDF"].map((item) => <p key={item} className="flex items-center gap-3 text-sm font-semibold text-slate-700"><CheckCircle2 size={18} className="text-gold-600" />{item}</p>)}</div><button onClick={() => user ? onDashboard() : onRegister()} className="mt-8 rounded-full bg-gold-400 px-7 py-3.5 font-bold text-ink-950 transition hover:bg-gold-300">{user ? "Acompanhar meu histórico" : "Criar minha conta"}</button></div><div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9"><div className="flex items-center gap-3"><Award size={28} className="text-gold-600" /><p className="font-serif text-2xl font-bold">Certificado de formação continuada</p></div><div className="mt-7 border-y border-slate-200 py-6 text-center"><p className="text-xs uppercase tracking-widest text-slate-400">Certificamos que</p><p className="mt-3 font-serif text-3xl italic">Seu Nome Aqui</p><p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-slate-500">concluiu uma formação online da Aprende+, com atividades, projetos e avaliação.</p></div><div className="mt-6 flex items-end justify-between text-xs text-slate-500"><span>Código<br /><strong className="mt-1 block font-mono text-ink-950">AP-XXXX-XXXX</strong></span><span className="text-right">Data<br /><strong className="mt-1 block text-ink-950">--/--/----</strong></span></div></div></div></section>

        <section className="border-t border-slate-200 bg-white px-4 py-16 sm:px-6"><div className="mx-auto max-w-4xl"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">Dúvidas frequentes</p><h2 className="mt-3 font-serif text-4xl font-bold">Antes de começar</h2></div><div className="mt-8 space-y-3">{[
          { q: "Os cursos são gratuitos?", a: "Sim. A inscrição, o conteúdo, as avaliações e os certificados são gratuitos. Os dados de progresso ficam salvos neste navegador." },
          { q: "O certificado é uma graduação?", a: "Não. É um certificado de formação continuada. Cursos de saúde não habilitam diagnóstico, prescrição ou exercício profissional." },
          { q: "Como a biblioteca verifica as fontes?", a: "Cada registro apresenta autores, instituição, ano, resumo e link para a publicação original. Consulte sempre o documento integral." },
        ].map((faq, index) => { const open = openFaq === index; return <div key={faq.q} className="overflow-hidden rounded-2xl border border-slate-200 bg-[#fbfcfE]"><button onClick={() => setOpenFaq(open ? null : index)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold">{faq.q}<ChevronDown size={18} className={`shrink-0 text-gold-600 transition ${open ? "rotate-180" : ""}`} /></button>{open && <p className="border-t border-slate-200 px-5 py-4 text-sm leading-relaxed text-slate-600">{faq.a}</p>}</div>; })}</div></div></section>
      </main>

      <footer className="bg-ink-950 px-4 py-10 text-cream sm:px-6"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row"><Logo light /><p className="text-center text-sm text-cream/50">Formação continuada, prática e fontes verificáveis.</p><p className="text-sm text-cream/40">© {new Date().getFullYear()} Aprende+</p></div></footer>
    </div>
  );
}
