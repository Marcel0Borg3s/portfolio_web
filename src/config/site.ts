/**
 * Tudo o que é "marca" do portfólio fica aqui.
 * Para reutilizar o projeto, troque estes valores e as cores em src/index.css.
 */
export const siteConfig = {
  title: 'Portfólio com IA',
  description:
    'Portfólio profissional com assistente de IA que responde apenas com base no currículo.',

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

  // Textos de interface
  ui: {
    viewCv: 'Ver currículo',
    downloadCv: 'Baixar currículo',
    askHere: 'Pergunte sobre o currículo',
    ask: 'Perguntar',
    thinking: 'consultando o currículo...',
    newChat: 'Nova conversa',
    sources: 'Fontes',
    emptyChat: 'Comece por uma sugestão ou escreva sua pergunta.',
    cvTitle: 'Currículo completo',
    cvHint: 'O mesmo arquivo que alimenta o assistente. Abra no navegador ou baixe em PDF ou DOCX.',
  },
} as const

export type SiteConfig = typeof siteConfig
