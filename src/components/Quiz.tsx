import { useState } from "react";
import {
  GraduationCap,
  ArrowLeft,
  ArrowRight,
  Award,
  RotateCcw,
  FileQuestion,
  Lightbulb,
  BookOpen,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { getCourseCompletion, getPassingScore } from "../data/catalog";
import type { AcademicCourse } from "../data/academic";
import type { Progress } from "../lib/store";

interface Props {
  course: AcademicCourse;
  progress: Progress;
  onFinish: (score: number) => void;
  onBack: () => void;
  onOpenCertificate: () => void;
  onReviewLesson: (lessonId: string) => void;
}

function scoreAnswers(answers: (number | null)[], course: AcademicCourse): number {
  return answers.reduce<number>(
    (total, answer, index) => total + (answer === course.quiz[index].answer ? 1 : 0),
    0,
  );
}

export default function Quiz({
  course,
  progress,
  onFinish,
  onBack,
  onOpenCertificate,
  onReviewLesson,
}: Props) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array(course.quiz.length).fill(null),
  );
  const [showResult, setShowResult] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const completion = getCourseCompletion(course, progress);
  const academicComplete = completion.academicComplete;
  const required = getPassingScore(course);
  const question = course.quiz[current];
  const selected = answers[current] ?? null;
  const passed = finalScore >= required;
  const incorrect = course.quiz
    .map((item, index) => ({ item, index }))
    .filter(({ item, index }) => answers[index] !== item.answer);

  function choose(option: number) {
    setAnswers((currentAnswers) =>
      currentAnswers.map((answer, index) => (index === current ? option : answer)),
    );
  }

  function next() {
    if (selected === null) return;
    if (current < course.quiz.length - 1) {
      setCurrent(current + 1);
      return;
    }

    const result = scoreAnswers(answers, course);
    setFinalScore(result);
    setShowResult(true);
    onFinish(result);
  }

  function retry() {
    setCurrent(0);
    setAnswers(Array(course.quiz.length).fill(null));
    setShowResult(false);
    setFinalScore(0);
  }

  return (
    <div className="flex min-h-screen flex-col bg-ink-950">
      <header className="border-b border-white/5 bg-ink-950/90">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-semibold text-cream/70 transition hover:text-gold-300"
          >
            <ArrowLeft size={17} /> Voltar ao painel
          </button>
          <span className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-400 text-ink-950">
              <GraduationCap size={18} strokeWidth={2.4} />
            </span>
            <span className="font-display text-xl tracking-wide">
              APRENDE<span className="text-gold-400">+</span>
            </span>
          </span>
          <span className="w-24" />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-12 sm:px-6">
        {!academicComplete ? (
          <div className="animate-fade-up text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold-400/10 text-gold-400">
              <Lock size={36} />
            </span>
            <h1 className="mt-6 font-display text-5xl tracking-wide">PROVA BLOQUEADA</h1>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-cream/65">
              Conclua as {completion.lessonsTotal} aulas, {completion.activitiesTotal} atividades e
              {completion.projectsTotal} projetos de {course.shortTitle} para liberar a avaliação e as dicas de revisão.
            </p>
            <button
              onClick={onBack}
              className="mt-8 rounded-full bg-gold-400 px-8 py-3 font-bold text-ink-950 transition hover:bg-gold-300"
            >
              Continuar na apostila
            </button>
          </div>
        ) : !showResult ? (
          <div className="animate-fade-up" key={current}>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-gold-400">
              <FileQuestion size={16} />
              Prova de {course.shortTitle} • Pergunta {current + 1} de {course.quiz.length}
            </div>

            <div className="mt-4 flex gap-2">
              {course.quiz.map((_, index) => (
                <span
                  key={index}
                  className={`h-1.5 flex-1 rounded-full transition ${
                    index < current
                      ? "bg-gold-400"
                      : index === current
                        ? "bg-gold-400/60"
                        : "bg-ink-700"
                  }`}
                />
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-sm text-cream/60">
              <Lock size={16} className="mt-0.5 shrink-0 text-gold-400" />
              Sem correção durante a prova. Você pode mudar sua resposta antes de avançar.
            </div>

            <h1 className="mt-8 font-display text-4xl leading-tight tracking-wide sm:text-5xl">
              {question.question}
            </h1>

            <div className="mt-8 space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selected === index;
                return (
                  <button
                    key={index}
                    onClick={() => choose(index)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition ${
                      isSelected
                        ? "border-gold-400 bg-gold-400/10"
                        : "border-white/10 bg-ink-900 hover:border-gold-400/50"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-lg ${
                        isSelected ? "bg-gold-400 text-ink-950" : "bg-ink-700 text-cream/70"
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1 font-medium text-cream/90">{option}</span>
                    {isSelected && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gold-400" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {current > 0 && (
                <button
                  onClick={() => setCurrent(current - 1)}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 px-6 py-4 font-semibold text-cream transition hover:border-gold-400/50"
                >
                  <ArrowLeft size={17} /> Anterior
                </button>
              )}
              <button
                onClick={next}
                disabled={selected === null}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gold-400 py-4 font-bold text-ink-950 transition hover:bg-gold-300 disabled:cursor-not-allowed disabled:bg-ink-700 disabled:text-cream/40"
              >
                {current < course.quiz.length - 1 ? "Próxima pergunta" : "Finalizar prova"}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-pop-in">
            <div className="text-center">
              <span
                className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full ${
                  passed ? "bg-gold-400/15 text-gold-400" : "bg-red-400/10 text-red-300"
                }`}
              >
                <Award size={48} />
              </span>
              <h1 className="mt-7 font-display text-6xl tracking-wide">
                {passed ? "APROVADO!" : "QUASE LÁ!"}
              </h1>
              <p className="mx-auto mt-4 max-w-md text-cream/70">
                Você acertou <strong className="text-gold-300">{finalScore} de {course.quiz.length}</strong>.
                {passed
                  ? " Seu certificado com o nome do cadastro está disponível."
                  : ` Para ser aprovado, acerte pelo menos ${required}. Revise as dicas e tente novamente.`}
              </p>
              <p className="mt-3 text-xs uppercase tracking-widest text-cream/40">
                Tentativas realizadas: {progress.attempts} • Sem limite
              </p>
            </div>

            <div className="mt-9 rounded-2xl border border-white/10 bg-ink-900 p-6">
              <div className="flex items-center gap-2 text-gold-300">
                <Lightbulb size={20} />
                <h2 className="font-display text-2xl tracking-wide">DICAS DE REVISÃO</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-cream/55">
                As dicas aparecem somente depois de concluir a apostila e finalizar a prova. Elas não
                mostram a alternativa correta.
              </p>

              {incorrect.length === 0 ? (
                <p className="mt-5 flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 size={19} /> Você acertou todas as questões.
                </p>
              ) : (
                <div className="mt-5 space-y-4">
                  {incorrect.map(({ item, index }) => (
                    <div key={index} className="rounded-xl border border-white/8 bg-ink-850 p-4">
                      <p className="font-semibold text-cream/85">{item.question}</p>
                      <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-gold-200/80">
                        <Lightbulb size={16} className="mt-0.5 shrink-0" /> {item.hint}
                      </p>
                      <button
                        onClick={() => onReviewLesson(item.lessonId)}
                        className="mt-3 flex items-center gap-2 text-sm font-bold text-gold-300 transition hover:text-gold-200"
                      >
                        <BookOpen size={15} /> Revisar artigo para esta questão
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {passed && (
                <button
                  onClick={onOpenCertificate}
                  className="flex items-center gap-2 rounded-full bg-gold-400 px-7 py-4 font-bold text-ink-950 transition hover:bg-gold-300"
                >
                  <Award size={19} /> Ver meu certificado
                </button>
              )}
              <button
                onClick={retry}
                className="flex items-center gap-2 rounded-full border border-gold-400/50 px-7 py-4 font-bold text-gold-300 transition hover:bg-gold-400/10"
              >
                <RotateCcw size={18} /> {passed ? "Refazer prova" : "Tentar novamente"}
              </button>
              <button
                onClick={onBack}
                className="rounded-full border border-white/20 px-7 py-4 font-semibold text-cream transition hover:border-gold-400/60 hover:text-gold-300"
              >
                Voltar ao painel
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
