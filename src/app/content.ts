export type Lang = 'pt' | 'en';

/** Um texto em cada idioma. Faltar um deles é erro de compilação. */
export type Text = Record<Lang, string>;

export interface Job {
  /** Área do trabalho, usada no mapa da abertura. */
  field: Text;
  company: string;
  /** O que a empresa faz, em uma frase. */
  about: Text;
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
  'LLM', 'Orquestração de agentes', 'MCP', 'IoT',
];

/** Ferramentas cujo nome muda em inglês. */
export const TOOLS_EN: Record<string, string> = { 'Orquestração de agentes': 'Agent orchestration' };

export const UI = {
  otherLang: { pt: 'English', en: 'Português' },
  work: { pt: 'Trabalho', en: 'Work' },
  projects: { pt: 'Projetos', en: 'Projects' },
  contact: { pt: 'Contato', en: 'Contact' },
  role: {
    pt: 'Engenheiro de software back-end em São Paulo. Trabalho com regras de negócio, bancos de dados, integrações e nuvem, da modelagem ao sistema em produção.',
    en: 'Back-end software engineer in São Paulo. I work with business rules, databases, integrations and the cloud, from data modeling to systems in production.',
  },
  workTitle: { pt: 'No que já trabalhei', en: 'What I have worked on' },
  pick: {
    pt: 'Escolha uma ferramenta para marcar onde ela foi usada.',
    en: 'Pick a tool to mark where it was used.',
  },
  now: { pt: 'hoje', en: 'now' },
  code: { pt: 'Ver o código', en: 'See the code' },
} satisfies Record<string, Text>;

export const JOBS: Job[] = [
  {
    field: { pt: 'Mercado financeiro', en: 'Financial market' },
    company: 'B3',
    about: {
      pt: 'Opera a infraestrutura do mercado financeiro brasileiro.',
      en: 'Runs the infrastructure of the Brazilian financial market.',
    },
    role: { pt: 'Analista de Engenharia de Software', en: 'Software Engineering Analyst' },
    place: { pt: 'São Paulo, híbrido', en: 'São Paulo, hybrid' },
    start: '2026-07',
    tasks: [
      { pt: 'Desenvolvo em Java as regras de uma plataforma de registro de instrumentos de crédito.', en: 'I develop the business rules, in Java, of a platform that registers credit instruments.' },
      { pt: 'Cuido da camada de dados em Oracle, com controle de unicidade e concorrência em alto volume.', en: 'I take care of the Oracle data layer, with uniqueness and concurrency control at high volume.' },
      { pt: 'Investigo incidentes de produção e implemento requisitos regulatórios do Banco Central.', en: 'I investigate production incidents and implement Central Bank of Brazil requirements.' },
      { pt: 'Participo da criação e da configuração de ambientes internos de agentes de IA, com ferramentas conectadas por MCP.', en: 'I help build and configure internal AI agent environments, with tools connected through MCP.' },
    ],
    tools: ['Java', 'PL/SQL', 'Oracle', 'Orquestração de agentes', 'MCP'],
  },
  {
    field: { pt: 'IoT para tratamento de água', en: 'IoT for water treatment' },
    company: 'Augen Engenharia',
    about: {
      pt: 'Automatiza o tratamento de água com sensores e software.',
      en: 'Automates water treatment with sensors and software.',
    },
    role: {
      pt: 'Desenvolvedor back-end e DevOps, estagiário até setembro de 2025',
      en: 'Back-end and DevOps developer, intern until September 2025',
    },
    place: { pt: 'Remoto', en: 'Remote' },
    start: '2025-01',
    end: '2026-07',
    tasks: [
      { pt: 'Trabalhei no back-end de um sistema que recebe mensagens de dispositivos IoT de tratamento de água, com um fluxo orientado a eventos.', en: 'Worked on the back end of a system that receives messages from water treatment IoT devices, with an event-driven flow.' },
      { pt: 'Cuidei do DevOps de vários sistemas: ambientes, deploy e infraestrutura na AWS.', en: 'Handled DevOps for several systems: environments, deployment and AWS infrastructure.' },
      { pt: 'Reforcei a segurança da nuvem com políticas de acesso, VPN e redes VPC, e analisei custos.', en: 'Strengthened cloud security with access policies, VPN and VPC networking, and analyzed costs.' },
      { pt: 'Também criei um sistema de precificação, da modelagem do banco à produção.', en: 'Also built a pricing system, from database modeling to production.' },
    ],
    tools: ['Python', 'PHP', 'Laravel', 'PostgreSQL', 'AWS', 'Docker', 'IoT'],
  },
  {
    field: { pt: 'Pesquisa em linguagem natural', en: 'Natural language research' },
    company: 'Hub de Inovação em IA, UFPel',
    about: {
      pt: 'Aproxima a universidade de empresas que trabalham com inteligência artificial.',
      en: 'Connects the university with companies working on artificial intelligence.',
    },
    role: { pt: 'Pesquisa voluntária', en: 'Volunteer research' },
    place: { pt: 'Pelotas', en: 'Pelotas, Brazil' },
    start: '2024-07',
    end: '2026-05',
    tasks: [
      { pt: 'Colaborei em sistemas RAG, chatbots com modelos de linguagem e tarefas de processamento de linguagem natural.', en: 'Contributed to RAG systems, chatbots built on language models and natural language processing tasks.' },
      { pt: 'Anotei conjuntos de dados e escrevi relatórios técnicos.', en: 'Annotated datasets and wrote technical reports.' },
    ],
    tools: ['LLM', 'RAG', 'NLP'],
  },
  {
    field: { pt: 'Sistema de gestão em Java', en: 'Management system in Java' },
    company: 'Mertins Tecnologias',
    about: {
      pt: 'Desenvolve o sistema de gestão interna de uma associação de criadores.',
      en: 'Develops the internal management system of a breeders’ association.',
    },
    role: { pt: 'Estágio em desenvolvimento Java', en: 'Java development intern' },
    place: { pt: 'Remoto', en: 'Remote' },
    start: '2023-11',
    end: '2025-01',
    tasks: [
      { pt: 'Desenvolvi e mantive aplicações full-stack, da interface ao banco PostgreSQL.', en: 'Developed and maintained full-stack applications, from the interface to the PostgreSQL database.' },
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
];
