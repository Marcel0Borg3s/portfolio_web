/** O perfil guarda um texto livre: a primeira linha é o nome, a segunda o cargo. */
export function parseIdentity(personalData: string) {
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
