export type Block =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; author?: string }
  | { type: "tip"; text: string }
  | { type: "example"; title: string; lines: string[] };

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  blocks: Block[];
}

export interface Module {
  id: string;
  number: number;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  /** Dica exibida somente no resultado, sem revelar a alternativa correta. */
  hint: string;
  /** Artigo para revisão, liberado depois que a apostila foi concluída. */
  lessonId: string;
}

export interface Course {
  id: string;
  name: string;
  shortTitle: string;
  title: string;
  category: string;
  description: string;
  level: string;
  workload: string;
  modules: Module[];
  quiz: QuizQuestion[];
}
