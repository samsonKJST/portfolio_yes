/**
 * Formate un numéro de téléphone en lien tel: sûr.
 * @param {string | null | undefined} phone
 * @returns {string}
 */
export function toTelHref(phone) {
  if (!phone) return ''
  const cleaned = String(phone).replace(/[^\d+]/g, '')
  return cleaned ? `tel:${cleaned}` : ''
}

/**
 * Retourne les initiales d'une entreprise pour les badges sans logo.
 * @param {string | null | undefined} name
 * @returns {string}
 */
export function getInitials(name) {
  if (!name) return '--'
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

/**
 * Normalise un élément de mission (chaîne ou objet { title, description }).
 * @param {string | { title?: string, description?: string }} mission
 * @returns {{ title: string, description: string }}
 */
export function normalizeMissionItem(mission) {
  if (typeof mission === 'string') {
    return { title: '', description: mission }
  }
  if (mission && typeof mission === 'object') {
    return {
      title: mission.title || '',
      description: mission.description || mission.text || ''
    }
  }
  return { title: '', description: '' }
}
