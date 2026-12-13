/** O perfil guarda um texto livre: a primeira linha é o nome, a segunda o cargo. */
export interface Identity {
  name: string
  role: string
  contacts: string
}

export interface ContactLinks {
  email: string | null
  linkedin: { href: string; label: string } | null
  location: string | null
}

export function parseIdentity(personalData: string): Identity {
  const lines = personalData
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  if (lines.length === 0) return { name: 'Candidato', role: '', contacts: '' }

  const [name, ...rest] = lines
  return {
    name,
    role: rest[0] ?? '',
    contacts: rest.slice(1).join(' · '),
  }
}

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

/** Separa o texto livre de contato em e-mail, LinkedIn e o resto (cidade, telefone). */
export function parseContacts(contacts: string): ContactLinks {
  const parts = contacts
    .split(/[·|]/)
    .map((part) => part.trim())
    .filter(Boolean)

  const email = parts.find((part) => EMAIL.test(part)) ?? null
  const linkedinPart = parts.find((part) => /linkedin\.com\//i.test(part)) ?? null
  const location = parts.find((part) => part !== email && part !== linkedinPart) ?? null

  return {
    email,
    linkedin: linkedinPart
      ? {
          href: /^https?:/i.test(linkedinPart) ? linkedinPart : `https://${linkedinPart}`,
          label: 'LinkedIn',
        }
      : null,
    location,
  }
}
