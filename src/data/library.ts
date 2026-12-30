export interface Publication {
  id: string;
  title: string;
  authors: string;
  institution: string;
  year: number;
  area: string;
  field: string;
  type: "Artigo científico" | "Revisão sistemática" | "Manual técnico" | "Diretriz" | "Documentação técnica" | "Livro acadêmico";
  abstract: string;
  url: string;
  doi?: string;
  courseIds: string[];
  featured?: boolean;
}

const p = (
  id: string,
  title: string,
  authors: string,
  institution: string,
  year: number,
  area: string,
  field: string,
  type: Publication["type"],
  abstract: string,
  url: string,
  courseIds: string[],
  doi?: string,
  featured = false,
): Publication => ({ id, title, authors, institution, year, area, field, type, abstract, url, courseIds, doi, featured });

/** Metadados conferidos nas paginas originais; resumos são sinteses editoriais. */
export const PUBLICATIONS: Publication[] = [
  p("roteiro-narrative", "Narrative theory and the dynamics of popular movies", "James E. Cutting", "Cornell University / Psychological Science", 2016, "Audiovisual", "Narratologia e cognição cinematográfica", "Artigo científico", "Analise de corpus e estudos sobre a estrutura narrativa de filmes populares, sequencias de cenas, transicoes e elementos visuais.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5133278/", ["roteiro", "animacao", "direcao-visual"], "10.3758/s13423-016-1051-4", true),
  p("roteiro-screenplay", "A computational approach to screenplay structure via multi-agent systems", "Mei-Hua Hsu et al.", "Entertainment Computing / Elsevier", 2026, "Audiovisual", "Estrutura de roteiros e analise computacional", "Artigo científico", "Framework de analise estrutural de roteiros que opera modelos de atos e beats, com discussao de precisao, interpretabilidade e limites do corpus.", "https://www.sciencedirect.com/science/article/abs/pii/S1875952125001570", ["roteiro"], "10.1016/j.entcom.2025.101077", true),
  p("saude-medication", "Medication errors in emergency departments: a systematic review and meta-analysis of prevalence and severity", "Phuong Thi Lan Nguyen et al.", "International Journal of Clinical Pharmacy", 2024, "Saude", "Seguranca do paciente e erros de medicacao", "Revisão sistemática", "Revisao sistematica e meta-analise sobre prevalencia e gravidade dos erros de medicacao em servicos de emergencia.", "https://pubmed.ncbi.nlm.nih.gov/38734867/", ["medicina"], "10.1007/s11096-024-01742-w", true),
  p("saude-communication", "Communication skills of medical students: survey of self- and external perception in a longitudinally based trend study", "Joachim Graf et al.", "BMC Medical Education", 2020, "Saude", "Comunicacao clinica e avaliacao por OSCE", "Artigo científico", "Estudo longitudinal que compara autoavaliacao e avaliacao externa de comunicacao durante exames clinicos estruturados.", "https://pubmed.ncbi.nlm.nih.gov/32393242/", ["medicina"], "10.1186/s12909-020-02049-w"),
  p("saude-history", "Significance of experts' overall ratings for medical student competence in relation to history-taking", "Luiz Ernesto de Almeida Troncon", "Sao Paulo Medical Journal / Universidade de Sao Paulo", 2006, "Saude", "Anamnese e avaliacao de competencias clinicas", "Artigo científico", "Estudo sobre avaliacao de competencia em anamnese por examinadores peritos e a relacao com comunicacao e completude das perguntas.", "https://pubmed.ncbi.nlm.nih.gov/16878194/", ["medicina"], "10.1590/s1516-31802006000200010"),
  p("desenho-cognitive", "Drawing as a versatile cognitive tool", "Judith E. Fan, Wilma A. Bainbridge, Rebecca Chamberlain e Jeffrey D. Wammes", "Nature Reviews Psychology", 2023, "Artes Visuais", "Cognicao, desenho e aprendizagem", "Revisão sistemática", "Revisao sobre os processos cognitivos envolvidos na producao e compreensao de desenhos, incluindo percepcao, memoria e comunicacao.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11377027/", ["desenho", "animacao"], "10.1038/s44159-023-00212-w", true),
  p("desenho-learning", "Why do learners who draw perform well? Investigating the role of visualization, generation and externalization in learner-generated drawing", "Steffen P. Schmidgall, Alexander Eitel e Katharina Scheiter", "Learning and Instruction / Elsevier", 2019, "Educacao e Artes Visuais", "Desenho como estrategia de aprendizagem", "Artigo científico", "Dois experimentos investigam visualizacao, geracao e externalizacao no desenho produzido por alunos.", "https://www.sciencedirect.com/science/article/abs/pii/S0959475217301214", ["desenho"], "10.1016/j.learninstruc.2018.01.006"),
  p("dubbing-effect", "The dubbing effect: an eye-tracking study on how viewers make dubbing work", "Pablo Romero-Fresco", "The Journal of Specialised Translation", 2020, "Audiovisual e Traducao", "Dublagem, percepcao e traducao audiovisual", "Artigo científico", "Estudo com rastreamento ocular que investiga como espectadores processam dublagem, comprensao e suspensao da descrenca.", "https://www.jostrans.org/article/view/7900", ["dublagem", "animacao"], "10.26034/cm.jostrans.2020.547", true),
  p("dubbing-culture", "The Translation of Culture-bound References for Dubbing: A Model for the Analysis", "Danguolė Satkauskaitė e Jurgita Astrauskienė", "Respectus Philologicus / Vilnius University", 2022, "Traducao Audiovisual", "Referencias culturais e sincronismo na dublagem", "Artigo científico", "Modelo para analisar referencias culturais na dublagem, considerando categorias, traducao, sincronias e restricoes do meio.", "https://www.zurnalai.vu.lt/respectus-philologicus/en/article/view/26231", ["dublagem"], "10.15388/RESPECTUS.2022.41.46.119"),
  p("photo-sony", "When should I use the manual exposure of my camera?", "Sony Support", "Sony Electronics", 2024, "Fotografia", "Exposicao manual e compensacao de exposicao", "Manual técnico", "Orientacao tecnica da Sony sobre ajuste manual da exposicao para temas claros, escuros e contraluz.", "https://www.sony.com/electronics/support/articles/00007773", ["fotografia"], undefined, true),
  p("photo-composition", "Photographic composition classification and dominant geometric element detection for outdoor scenes", "Jun-Tae Lee, Han-Ul Kim, Chul Lee e Chang-Su Kim", "Journal of Visual Communication and Image Representation / Elsevier", 2018, "Fotografia e Visualizacao", "Composicao fotografica e elementos geometricos", "Artigo científico", "Pesquisa que classifica regras de composicao em cenas externas e detecta elementos geometricos com rede neural convolucional.", "https://www.sciencedirect.com/science/article/abs/pii/S1047320318301147", ["fotografia", "direcao-visual"], "10.1016/j.jvcir.2018.05.018"),
  p("web-js", "JavaScript Guide", "MDN Web Docs contributors", "Mozilla Developer Network", 2026, "Tecnologia", "JavaScript, ECMAScript e desenvolvimento web", "Documentação técnica", "Guia da MDN com sintaxe, tipos, controle de fluxo, funcoes, objetos, promises e modulos de JavaScript.", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", ["web"], undefined, true),
  p("web-wcag", "Web Content Accessibility Guidelines (WCAG) 2.2", "W3C Accessibility Guidelines Working Group", "World Wide Web Consortium (W3C)", 2024, "Tecnologia e Acessibilidade", "Acessibilidade de conteudo web", "Diretriz", "Recomendacao W3C com criterios testaveis para tornar conteudo web mais acessivel em diferentes dispositivos.", "https://www.w3.org/TR/WCAG22/", ["web"], undefined, true),
  p("data-pandas", "pandas documentation - User Guide", "pandas project contributors", "pandas / PyData", 2026, "Dados e Tecnologia", "Python, pandas e manipulacao de dados", "Documentação técnica", "Documentacao oficial com guias de conceitos, estruturas de dados, dados faltantes, indexacao e transformacoes de dados.", "https://pandas.pydata.org/docs/user_guide/index.html", ["dados"], undefined, true),
  p("data-book", "Python for Data Analysis, 3rd Edition", "Wes McKinney", "O'Reilly Media", 2022, "Dados e Tecnologia", "Analise de dados com Python e pandas", "Livro acadêmico", "Manual pratico sobre manipulacao, limpeza, transformacao, visualizacao e analise de datasets com Python e pandas.", "https://www.oreilly.com/library/view/python-for-data/9781098104023/", ["dados"]),
  p("animation-blender", "Keyframes - Blender 4.2 LTS Manual", "Blender Foundation", "Blender Foundation", 2024, "Animacao", "Keyframes, interpolacao e animacao", "Manual técnico", "Manual tecnico sobre keyframes, tipos, interpolacao, edicao e keying sets no Blender 4.2 LTS.", "https://docs.blender.org/manual/en/4.2/animation/keyframes/index.html", ["animacao"]),
];

export function getPublication(id: string): Publication | undefined {
  return PUBLICATIONS.find((publication) => publication.id === id);
}

export function getPublicationsForCourse(courseId: string): Publication[] {
  return PUBLICATIONS.filter((publication) => publication.courseIds.includes(courseId));
}

export function formatReference(publication: Publication): string {
  const doi = publication.doi ? ` DOI: https://doi.org/${publication.doi}.` : "";
  return `${publication.authors} (${publication.year}). ${publication.title}. ${publication.institution}.${doi} Disponível em: ${publication.url}`;
}
