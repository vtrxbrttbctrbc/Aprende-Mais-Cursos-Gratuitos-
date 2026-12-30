import type { ReactNode } from "react";
import {
  Award,
  BookOpen,
  ChartNoAxesCombined,
  Clapperboard,
  Code2,
  Camera,
  GraduationCap,
  Mic,
  PenTool,
  Stethoscope,
} from "lucide-react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400 text-ink-950 shadow-sm">
        <GraduationCap size={22} strokeWidth={2.3} />
      </span>
      <span className={`font-display text-2xl tracking-wide ${light ? "text-cream" : "text-ink-950"}`}>
        APRENDE<span className="text-gold-500">+</span>
      </span>
    </span>
  );
}

export function CourseIcon({ courseId, size = 24 }: { courseId: string; size?: number }) {
  const props = { size, strokeWidth: 1.8 };
  if (courseId === "medicina") return <Stethoscope {...props} />;
  if (courseId === "desenho") return <PenTool {...props} />;
  if (courseId === "dublagem") return <Mic {...props} />;
  if (courseId === "fotografia") return <Camera {...props} />;
  if (courseId === "web") return <Code2 {...props} />;
  if (courseId === "dados") return <ChartNoAxesCombined {...props} />;
  if (courseId === "animacao" || courseId === "direcao-visual") return <Clapperboard {...props} />;
  return <BookOpen {...props} />;
}

export function ProgressBar({ value, label, dark = false }: { value: number; label: string; dark?: boolean }) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div>
      <div className={`flex items-center justify-between gap-3 text-xs font-semibold ${dark ? "text-cream/55" : "text-slate-500"}`}>
        <span>{label}</span><span className="text-gold-600">{safe}%</span>
      </div>
      <div className={`mt-2 h-2 overflow-hidden rounded-full ${dark ? "bg-white/10" : "bg-slate-200"}`}>
        <div className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-500" style={{ width: `${safe}%` }} />
      </div>
    </div>
  );
}

export function Badge({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "green" | "slate" | "blue" }) {
  const styles = {
    gold: "border-gold-400/30 bg-gold-400/10 text-gold-700",
    green: "border-emerald-400/30 bg-emerald-400/10 text-emerald-700",
    slate: "border-slate-200 bg-slate-100 text-slate-600",
    blue: "border-sky-400/30 bg-sky-400/10 text-sky-700",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${styles[tone]}`}>{children}</span>;
}

export function CertificateMark({ size = 24 }: { size?: number }) {
  return <Award size={size} />;
}
