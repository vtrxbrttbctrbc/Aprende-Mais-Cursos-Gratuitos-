import { GraduationCap, Printer, ArrowLeft, Award, Share2, Lock } from "lucide-react";
import { getCourseCompletion, getCourseDisciplines } from "../data/catalog";
import type { AcademicCourse } from "../data/academic";
import type { User, Progress } from "../lib/store";

interface Props {
  course: AcademicCourse;
  user: User;
  progress: Progress;
  onBack: () => void;
}

export default function Certificate({ course, user, progress, onBack }: Props) {
  const date = progress.certificateDate
    ? new Date(progress.certificateDate).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

  const code = progress.certificateCode ?? "Aguardando emissão";
  const completion = getCourseCompletion(course, progress);
  const articleCount = completion.lessonsTotal;
  const disciplineCount = getCourseDisciplines(course).length;

  function handlePrint() {
    window.print();
  }

  async function handleShare() {
    const text = `Concluí o curso “${course.title}” da Aprende+ (100% gratuito) e recebi meu certificado! Código de verificação: ${code}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `Meu certificado — ${course.shortTitle}`, text });
      } catch {
        // O usuário pode cancelar o compartilhamento nativo.
      }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        alert("Texto copiado! Cole onde quiser compartilhar.");
      } catch {
        alert(text);
      }
    }
  }

  if (!completion.certificateEligible) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-950 px-4">
        <div className="max-w-md text-center">
          <Lock size={42} className="mx-auto text-gold-400" />
          <h1 className="mt-5 font-display text-5xl tracking-wide">CERTIFICADO BLOQUEADO</h1>
          <p className="mt-4 text-cream/65">Conclua as aulas, atividades e projetos e passe na avaliação final para emitir este certificado.</p>
          <button onClick={onBack} className="mt-7 rounded-full bg-gold-400 px-7 py-3 font-bold text-ink-950">Voltar ao painel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-950">
      <header className="border-b border-white/5 bg-ink-950/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-cream/70 transition hover:text-gold-300">
            <ArrowLeft size={17} /> Voltar ao painel
          </button>
          <span className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-400 text-ink-950">
              <GraduationCap size={18} strokeWidth={2.4} />
            </span>
            <span className="font-display text-xl tracking-wide">APRENDE<span className="text-gold-400">+</span></span>
          </span>
          <span className="w-24" />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-300">
            <Award size={14} /> Parabéns, {user.name.split(" ")[0]}!
          </span>
          <h1 className="mt-5 font-display text-5xl tracking-wide sm:text-6xl">SEU CERTIFICADO ESTÁ <span className="text-gold-400">PRONTO</span></h1>
          <p className="mx-auto mt-3 max-w-xl text-cream/65">Emitido com o nome do seu cadastro. Imprima ou salve em PDF para compartilhar.</p>
        </div>

        <div id="certificate-print" className="animate-pop-in mx-auto mt-10 max-w-4xl rounded-md bg-paper p-3 text-ink-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] sm:p-4">
          <div className="rounded border-[3px] border-ink-900/80 p-1.5">
            <div className="relative rounded border border-gold-500/80 px-6 py-10 text-center sm:px-12 sm:py-14">
              <span className="absolute left-3 top-3 font-serif text-2xl text-gold-600">❦</span>
              <span className="absolute right-3 top-3 font-serif text-2xl text-gold-600">❦</span>
              <span className="absolute bottom-3 left-3 font-serif text-2xl text-gold-600">❦</span>
              <span className="absolute bottom-3 right-3 font-serif text-2xl text-gold-600">❦</span>

              <GraduationCap size={36} className="mx-auto text-gold-600" />
              <p className="mt-3 font-display text-4xl tracking-[0.25em] sm:text-5xl">CERTIFICADO</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-ink-900/55">Aprende+ • Cursos online gratuitos</p>
              <div className="mx-auto mt-6 h-px w-40 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-ink-900/50">Certificamos que</p>
              <p className="mt-2 font-script text-5xl leading-tight text-ink-900 sm:text-6xl">{user.name}</p>
              <div className="mx-auto mt-2 h-px w-64 bg-ink-900/30" />

              <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-ink-900/70 sm:text-base">
                concluiu com êxito o curso de <strong className="text-ink-900">{course.title}</strong>, com carga horária estimada de <strong className="text-ink-900">{course.workload}</strong>, compreendendo {course.modules.length} módulos, {disciplineCount} disciplinas, {articleCount} aulas, {completion.activitiesTotal} atividades práticas e {completion.projectsTotal} projetos.
              </p>
              {course.id === "medicina" && (
                <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-ink-900/55">Formação técnica em Medicina e Saúde. Este documento não é diploma nem habilitação profissional.</p>
              )}
              {course.certificateNote && course.id !== "medicina" && (
                <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-ink-900/55">{course.certificateNote}</p>
              )}
              <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-ink-900/55">Documento de formação continuada Aprende+. Não equivale a graduação, registro profissional ou certificação técnica oficial.</p>

              <div className="mt-10 flex items-end justify-between gap-4 text-[10px] uppercase tracking-[0.2em] text-ink-900/55 sm:text-xs">
                <span className="text-left">Código de verificação<br /><span className="mt-1 block font-mono text-sm font-bold tracking-normal text-ink-900 sm:text-base">{code}</span></span>
                <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-gold-500 bg-gradient-to-br from-gold-300/40 to-gold-500/30 sm:h-24 sm:w-24">
                  <Award size={34} className="text-gold-600" />
                  <span className="absolute -inset-1.5 rounded-full border border-gold-500/50" />
                </span>
                <span className="text-right">Data de conclusão<br /><span className="mt-1 block font-serif text-sm font-bold normal-case tracking-normal text-ink-900 sm:text-base">{date}</span></span>
              </div>

              <div className="mt-10 flex items-end justify-between px-2 text-[10px] uppercase tracking-[0.2em] text-ink-900/55 sm:text-xs">
                <span className="text-center"><span className="block font-script text-2xl normal-case tracking-normal text-ink-900">Equipe Aprende+</span><span className="mt-1 block border-t border-ink-900/40 pt-1">Coordenação do curso</span></span>
                <span className="text-center"><span className="block font-script text-2xl normal-case tracking-normal text-ink-900">Aprende+</span><span className="mt-1 block border-t border-ink-900/40 pt-1">Direção pedagógica</span></span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button onClick={handlePrint} className="flex items-center gap-2.5 rounded-full bg-gold-400 px-8 py-4 font-bold text-ink-950 transition hover:bg-gold-300"><Printer size={19} /> Imprimir / Salvar em PDF</button>
          <button onClick={handleShare} className="flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-4 font-semibold text-cream transition hover:border-gold-400/60 hover:text-gold-300"><Share2 size={19} /> Compartilhar</button>
          <button onClick={onBack} className="flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-4 font-semibold text-cream transition hover:border-gold-400/60 hover:text-gold-300"><ArrowLeft size={18} /> Voltar ao painel</button>
        </div>
        <p className="mt-8 text-center text-sm text-cream/40">Dica: na janela de impressão, escolha “Salvar como PDF” e orientação paisagem.</p>
      </main>
    </div>
  );
}
