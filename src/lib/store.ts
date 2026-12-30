export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface Progress {
  completed: string[];
  /** Atividades práticas concluídas, identificadas pela disciplina. */
  activities: string[];
  /** Projetos de módulo entregues e revisados. */
  projects: string[];
  quizPassed: boolean;
  quizScore: number;
  attempts: number;
  certificateCode: string | null;
  certificateDate: string | null;
}

const USERS_KEY = "roteiropro_users";
const SESSION_KEY = "roteiropro_session";
const PROGRESS_PREFIX = "aprende_plus_progress_";
const LEGACY_PROGRESS_PREFIX = "roteiropro_progress_";

export function emptyProgress(): Progress {
  return {
    completed: [],
    activities: [],
    projects: [],
    quizPassed: false,
    quizScore: 0,
    attempts: 0,
    certificateCode: null,
    certificateDate: null,
  };
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

function normalizeProgress(value: Partial<Progress> | null): Progress {
  if (!value) return emptyProgress();
  return {
    completed: Array.isArray(value.completed) ? value.completed : [],
    activities: Array.isArray(value.activities) ? value.activities : [],
    projects: Array.isArray(value.projects) ? value.projects : [],
    quizPassed: Boolean(value.quizPassed),
    quizScore: Number.isFinite(value.quizScore) ? Number(value.quizScore) : 0,
    attempts: Number.isFinite(value.attempts) ? Number(value.attempts) : 0,
    certificateCode: typeof value.certificateCode === "string" ? value.certificateCode : null,
    certificateDate: typeof value.certificateDate === "string" ? value.certificateDate : null,
  };
}

export function getUsers(): User[] {
  return read<User[]>(USERS_KEY, []);
}

export function registerUser(name: string, email: string, password: string): { user?: User; error?: string } {
  const users = getUsers();
  const normalized = email.trim().toLowerCase();
  if (users.some((u) => u.email === normalized)) {
    return { error: "Já existe uma conta com este e-mail. Faça login para continuar." };
  }
  const user: User = {
    id: Math.random().toString(36).slice(2, 10) + Date.now().toString(36),
    name: name.trim(),
    email: normalized,
    password,
    createdAt: new Date().toISOString(),
  };
  write(USERS_KEY, [...users, user]);
  localStorage.setItem(SESSION_KEY, user.id);
  return { user };
}

export function loginUser(email: string, password: string): { user?: User; error?: string } {
  const user = getUsers().find((u) => u.email === email.trim().toLowerCase());
  if (!user) return { error: "Conta não encontrada. Verifique o e-mail ou crie uma conta grátis." };
  if (user.password !== password) return { error: "Senha incorreta. Tente novamente." };
  localStorage.setItem(SESSION_KEY, user.id);
  return { user };
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

export function getCurrentUser(): User | null {
  const id = localStorage.getItem(SESSION_KEY);
  if (!id) return null;
  return getUsers().find((u) => u.id === id) ?? null;
}

export function getProgress(userId: string, courseId = "roteiro"): Progress {
  const key = PROGRESS_PREFIX + userId + "_" + courseId;
  const stored = read<Partial<Progress> | null>(key, null);
  if (stored) return normalizeProgress(stored);

  // Migra as chaves do aplicativo anterior sem apagar o progresso.
  const legacyKeys = courseId === "roteiro"
    ? [LEGACY_PROGRESS_PREFIX + userId, LEGACY_PROGRESS_PREFIX + userId + "_" + courseId]
    : [LEGACY_PROGRESS_PREFIX + userId + "_" + courseId];
  for (const key of legacyKeys) {
    const legacy = read<Partial<Progress> | null>(key, null);
    if (legacy) return normalizeProgress(legacy);
  }
  return emptyProgress();
}

export function saveProgress(userId: string, courseId: string, progress: Progress) {
  write(PROGRESS_PREFIX + userId + "_" + courseId, progress);
}

export function generateCertificateCode(courseId = "roteiro"): string {
  const prefixes: Record<string, string> = {
    roteiro: "RI",
    medicina: "ME",
    desenho: "DE",
    dublagem: "DU",
    fotografia: "FO",
    web: "WE",
    dados: "DA",
    animacao: "AN",
    "direcao-visual": "DV",
  };
  const part = () => Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AP-${prefixes[courseId] ?? "CO"}-${part()}-${part()}`;
}
