/**
 * Tudo o que é "marca" do portfólio fica aqui.
 * Para reutilizar o projeto, troque estes valores e as cores em src/index.css.
 */
export const siteConfig = {
  title: 'Portfólio com IA',
  description:
    'Portfólio profissional com assistente de IA que responde apenas com base no currículo.',

  // Contato público. O WhatsApp leva mensagem pronta, para o recrutador só confirmar.
  contact: {
    whatsapp: {
      number: '5519999779611',
      message: 'Olá Marcelo, vi seu portfólio e quero falar sobre uma oportunidade.',
    },
  },

  // Nome exibido para cada categoria de competência vinda do banco.
  categoryLabels: {
    operacao: 'Operação',
    backend: 'Desenvolvimento',
    processos: 'Processos e controles',
    dados: 'Indicadores e dados',
  } as Record<string, string>,

  // Personagem do assistente
  assistant: {
    name: 'Nobi',
    role: 'assistente do currículo',
    greeting:
      'Oi! Sou o Nobi. Leu o currículo inteiro e posso responder sobre experiência, formação, competências, projetos e certificações.',
    disclaimer: 'Respostas geradas só a partir do currículo. Se algo não estiver lá, eu aviso.',
    suggestions: [
      'Quais tecnologias ele domina?',
      'Resuma a experiência profissional',
      'Qual a formação acadêmica?',
      'Quais projetos ele já entregou?',
    ],
  },

  // Rótulos das seções, na ordem em que aparecem
  sections: {
    experience: 'Experiência profissional',
    education: 'Formação acadêmica',
    skills: 'Competências técnicas',
    projects: 'Projetos',
    certifications: 'Cursos e certificações',
  },

  // Textos de interface. O {format} vira a extensão real do arquivo do currículo.
  ui: {
    viewCv: 'Ver currículo',
    downloadCv: 'Baixar PDF',
    downloadDocx: 'DOCX',
    downloadDocxTitle: 'Baixar em Word, para editar',
    whatsapp: 'WhatsApp',
    askHere: 'Pergunte sobre o currículo',
    ask: 'Perguntar',
    thinking: 'consultando o currículo...',
    newChat: 'Nova conversa',
    sources: 'Fontes',
    emptyChat: 'Comece por uma sugestão ou escreva sua pergunta.',
    cvTitle: 'Currículo completo',
    cvHintPdf:
      'PDF para ler agora, no navegador ou no celular. O DOCX é o mesmo arquivo que alimenta o assistente, para quem quiser editar.',
    cvHintDocx: 'O mesmo arquivo que alimenta o assistente, em {format}. Abra no Word ou no seu editor.',
  },
} as const

export type SiteConfig = typeof siteConfig
