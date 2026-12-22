export type Lang = 'pt' | 'en';

/** Um texto em cada idioma. Faltar um deles é erro de compilação. */
export type Text = Record<Lang, string>;

export interface Job {
  company: Text;
  role: Text;
  place: Text;
  /** Meses no formato AAAA-MM. Sem `end`, o trabalho é o atual. */
  start: string;
  end?: string;
  tasks: Text[];
  tools: string[];
}

export interface Project {
  name: Text;
  summary: Text;
  steps: Text[];
  tools: string[];
  code?: string;
}

const same = (text: string): Text => ({ pt: text, en: text });

export const TOOLS = [
  'Java', 'PL/SQL', 'Oracle', 'Python', 'PHP', 'Laravel',
  'PostgreSQL', 'AWS', 'Docker', 'React', 'PyTorch', 'NLP',
];

export const UI = {
  otherLang: { pt: 'English', en: 'Português' },
  work: { pt: 'Trabalho', en: 'Work' },
  projects: { pt: 'Projetos', en: 'Projects' },
  contact: { pt: 'Contato', en: 'Contact' },
  role: {
    pt: 'Engenheiro de software back-end em São Paulo. Trabalho com Java e PL/SQL na B3, a bolsa de valores do Brasil.',
    en: 'Back-end software engineer in São Paulo. I work with Java and PL/SQL at B3, the Brazilian stock exchange.',
  },
  before: { pt: 'Tempo de execução de uma procedure Oracle', en: 'Running time of an Oracle procedure' },
  after: { pt: 'Depois de otimizada', en: 'After optimization' },
  scale: {
    pt: 'Barras em escala. Até 95% menos tempo, no melhor caso entre as procedures que otimizei.',
    en: 'Bars drawn to scale. Up to 95% less time, in the best case among the procedures I optimized.',
  },
  workTitle: { pt: 'Onde trabalhei', en: 'Where I have worked' },
  pick: {
    pt: 'Escolha uma ferramenta para marcar onde ela foi usada.',
    en: 'Pick a tool to mark where it was used.',
  },
  bars: {
    pt: 'As barras mostram quando cada trabalho aconteceu.',
    en: 'The bars show when each job took place.',
  },
  now: { pt: 'hoje', en: 'now' },
  code: { pt: 'Ver o código', en: 'See the code' },
} satisfies Record<string, Text>;

export const JOBS: Job[] = [
  {
    company: { pt: 'B3', en: 'B3, Brazilian stock exchange' },
    role: { pt: 'Analista de Engenharia de Software', en: 'Software Engineering Analyst' },
    place: { pt: 'São Paulo, híbrido', en: 'São Paulo, hybrid' },
    start: '2026-07',
    tasks: [
      { pt: 'Desenvolvo back-end em Java para uma plataforma de registro de instrumentos de crédito.', en: 'I develop Java back-end features for a platform that registers credit instruments.' },
      { pt: 'Escrevo e otimizo procedures PL/SQL em um banco Oracle de alta volumetria, com controle de unicidade e concorrência.', en: 'I write and optimize PL/SQL procedures on a high-volume Oracle database, with uniqueness and concurrency control.' },
      { pt: 'Investigo incidentes de produção e implemento requisitos regulatórios do Banco Central.', en: 'I investigate production incidents and implement Central Bank of Brazil requirements.' },
    ],
    tools: ['Java', 'PL/SQL', 'Oracle'],
  },
  {
    company: same('Augen Engenharia'),
    role: { pt: 'Desenvolvedor back-end e DevOps', en: 'Back-end and DevOps developer' },
    place: { pt: 'Remoto', en: 'Remote' },
    start: '2025-09',
    end: '2026-07',
    tasks: [
      { pt: 'Criei do zero um sistema de precificação, da modelagem do banco à produção na AWS.', en: 'Built a pricing system from scratch, from database modeling to production on AWS.' },
      { pt: 'Reforcei a segurança da nuvem com políticas de acesso e redes VPC e analisei custos.', en: 'Strengthened cloud security with access policies and VPC networking, and analyzed costs.' },
      { pt: 'Evoluí a plataforma principal para receber um volume crescente de dados de IoT.', en: 'Evolved the core platform to take in a growing volume of IoT data.' },
    ],
    tools: ['PHP', 'Laravel', 'PostgreSQL', 'AWS'],
  },
  {
    company: same('Augen Engenharia'),
    role: { pt: 'Estágio em back-end', en: 'Back-end intern' },
    place: { pt: 'Remoto', en: 'Remote' },
    start: '2025-01',
    end: '2025-09',
    tasks: [
      { pt: 'Construí um fluxo orientado a eventos para processar mensagens de dispositivos IoT.', en: 'Built an event-driven flow to process messages from IoT devices.' },
      { pt: 'Padronizei os ambientes de desenvolvimento e produção.', en: 'Standardized development and production environments.' },
      { pt: 'Reestruturei o deploy de uma aplicação crítica, com acesso por VPN e CDN.', en: 'Restructured the deployment of a critical application, with VPN access and a CDN.' },
    ],
    tools: ['Python', 'PHP', 'Laravel', 'AWS', 'Docker'],
  },
  {
    company: { pt: 'Hub de Inovação em IA, UFPel', en: 'AI Innovation Hub, UFPel' },
    role: { pt: 'Pesquisa voluntária', en: 'Volunteer research' },
    place: { pt: 'Pelotas', en: 'Pelotas, Brazil' },
    start: '2024-07',
    end: '2026-05',
    tasks: [
      { pt: 'Colaborei em sistemas RAG, chatbots com modelos de linguagem e tarefas de processamento de linguagem natural.', en: 'Contributed to RAG systems, chatbots built on language models and natural language processing tasks.' },
      { pt: 'Anotei conjuntos de dados e escrevi relatórios técnicos.', en: 'Annotated datasets and wrote technical reports.' },
    ],
    tools: ['RAG', 'NLP'],
  },
  {
    company: same('Mertins Tecnologias'),
    role: { pt: 'Estágio em desenvolvimento Java', en: 'Java development intern' },
    place: { pt: 'Remoto', en: 'Remote' },
    start: '2023-11',
    end: '2025-01',
    tasks: [
      { pt: 'Desenvolvi e mantive aplicações full-stack em Java com um framework próprio da empresa.', en: 'Developed and maintained full-stack Java applications with an in-house framework.' },
      { pt: 'Corrigi falhas, atendi a pedidos de usuários e mantive a documentação técnica.', en: 'Fixed bugs, handled user requests and maintained the technical documentation.' },
    ],
    tools: ['Java', 'PostgreSQL'],
  },
];

export const PROJECTS: Project[] = [
  {
    name: { pt: 'Análise de imagens médicas', en: 'Medical image analysis' },
    summary: {
      pt: 'Recebe raios-X no formato DICOM, guarda em um servidor hospitalar de imagens e usa um modelo pré-treinado para apontar possíveis patologias.',
      en: 'Takes X-rays in DICOM format, stores them in a hospital image server and uses a pre-trained model to point out possible pathologies.',
    },
    steps: [{ pt: 'Raio-X', en: 'X-ray' }, { pt: 'Servidor Orthanc', en: 'Orthanc server' }, same('API'), { pt: 'Modelo', en: 'Model' }, { pt: 'Tela', en: 'Screen' }],
    tools: ['Python', 'FastAPI', 'PyTorch', 'React', 'Docker'],
    // Incluir `code` quando a versão limpa do repositório estiver no ar
  },
  {
    name: { pt: 'Analisador de dependência para português', en: 'Dependency parser for Portuguese' },
    summary: {
      pt: 'Descobre qual palavra depende de qual em uma frase. É o treinamento do LAL-Parser, um projeto de código aberto já existente, com o corpus Bosque e o BERTimbau. Em andamento.',
      en: 'Works out which word depends on which in a sentence. It trains LAL-Parser, an existing open-source project, on the Bosque corpus with BERTimbau. In progress.',
    },
    steps: [same('Bosque'), same('BERTimbau'), same('LAL-Parser'), { pt: 'Árvore da frase', en: 'Sentence tree' }],
    tools: ['Python', 'PyTorch', 'NLP'],
    code: 'https://github.com/LeoMarotta/LAL-Parser-PT',
  },
];

export const FACTS: { title: Text; text: Text }[] = [
  {
    title: { pt: 'Formação', en: 'Education' },
    text: {
      pt: 'Bacharelado em Ciência da Computação, Universidade Federal de Pelotas. Conclusão prevista para junho de 2027.',
      en: 'Bachelor of Computer Science, Federal University of Pelotas. Expected graduation: June 2027.',
    },
  },
  {
    title: { pt: 'Idiomas', en: 'Languages' },
    text: {
      pt: 'Português nativo e inglês fluente. Espanhol e francês básicos.',
      en: 'Native Portuguese and fluent English. Basic Spanish and French.',
    },
  },
  {
    title: { pt: 'Em projetos pessoais', en: 'In personal projects' },
    text: { pt: 'Spring, Angular, Kubernetes e Terraform.', en: 'Spring, Angular, Kubernetes and Terraform.' },
  },
];
