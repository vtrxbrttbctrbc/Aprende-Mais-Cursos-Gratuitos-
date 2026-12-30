import { useState } from "react";
import { GraduationCap, Mail, Lock, User as UserIcon, Eye, EyeOff, AlertCircle, ArrowLeft, BadgeCheck } from "lucide-react";
import type { User } from "../lib/store";

interface Props {
  mode: "register" | "login";
  onSwitch: (mode: "register" | "login") => void;
  onBack: () => void;
  onSubmit: (data: { name: string; email: string; password: string }) => { user?: User; error?: string };
}

export default function Auth({ mode, onSwitch, onBack, onSubmit }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isRegister = mode === "register";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (isRegister && name.trim().length < 3) {
      setError("Informe seu nome completo (mínimo 3 letras) — ele aparecerá no certificado.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Informe um e-mail válido.");
      return;
    }
    if (password.length < 6) {
      setError("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    if (isRegister && password !== confirm) {
      setError("As senhas não coincidem");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const result = onSubmit({ name: name.trim(), email: email.trim(), password });
      setLoading(false);
      if (result.error) setError(result.error);
    }, 450);
  }

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-ink-800 py-3.5 pl-11 pr-4 text-cream placeholder:text-cream/35 outline-none transition focus:border-gold-400/70 focus:ring-2 focus:ring-gold-400/20";

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-950 px-4 py-12">
      <div className="w-full max-w-md animate-fade-up">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-cream/60 transition hover:text-gold-300"
        >
          <ArrowLeft size={16} /> Voltar ao site
        </button>

        <div className="rounded-3xl border border-white/8 bg-ink-900 p-8 shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400 text-ink-950">
              <GraduationCap size={22} strokeWidth={2.4} />
            </span>
            <span className="font-display text-2xl tracking-wide">
              APRENDE<span className="text-gold-400">+</span>
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl tracking-wide">
            {isRegister ? "CRIE SUA CONTA GRÁTIS" : "BEM-VINDO DE VOLTA"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-cream/60">
            {isRegister
              ? "Leva menos de 1 minuto. Seu nome de cadastro será o nome do seu certificado."
              : "Entre para continuar de onde parou em sua trilha."}
          </p>

          {/* mode tabs */}
          <div className="mt-6 grid grid-cols-2 rounded-xl border border-white/10 bg-ink-800 p-1">
            {(["register", "login"] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  onSwitch(m);
                  setError(null);
                }}
                className={`rounded-lg py-2.5 text-sm font-bold transition ${
                  mode === m ? "bg-gold-400 text-ink-950" : "text-cream/60 hover:text-cream"
                }`}
              >
                {m === "register" ? "Criar conta" : "Entrar"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isRegister && (
              <div className="relative">
                <UserIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nome completo (vai no certificado)"
                  className={inputCls}
                  autoComplete="name"
                />
              </div>
            )}

            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu e-mail"
                className={inputCls}
                autoComplete="email"
              />
            </div>

            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha (mín. 6 caracteres)"
                className={inputCls}
                autoComplete={isRegister ? "new-password" : "current-password"}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/40 transition hover:text-gold-300"
                aria-label="Mostrar senha"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {isRegister && (
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
                <input
                  type={showPass ? "text" : "password"}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Confirme a senha"
                  className={inputCls}
                  autoComplete="new-password"
                />
              </div>
            )}

            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gold-400 py-4 font-bold text-ink-950 transition hover:bg-gold-300 disabled:opacity-60"
            >
              {loading ? "Processando..." : isRegister ? "Criar conta e começar" : "Entrar no curso"}
            </button>
          </form>

          {isRegister && (
            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-cream/45">
              <BadgeCheck size={15} className="mt-0.5 shrink-0 text-gold-400" />
              Ao criar a conta, você concorda em estudar a apostila e receber o certificado com o
              nome informado acima. Tudo 100% gratuito.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
