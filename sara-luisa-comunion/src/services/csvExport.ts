import type { GeneratedGuestLink } from './linkGenerator'

/** Escapa un valor para que sea seguro dentro de un campo CSV (RFC 4180 simplificado). */
function escapeCsvField(value: string | number | boolean): string {
  const text = String(value)
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

/**
 * Convierte la lista de enlaces generados en un documento CSV, incluyendo
 * únicamente los campos necesarios para compartir el enlace (sin exponer
 * notas internas de administración).
 */
export function buildGuestLinksCsv(links: GeneratedGuestLink[]): string {
  const header = ['id', 'nombre', 'maxInvitados', 'maxConfirmado', 'enlace']
  const rows = links.map(({ guest, url }) =>
    [guest.id, guest.name, guest.maxGuests, guest.maxGuestsConfirmed ? 'sí' : 'por confirmar', url].map(escapeCsvField).join(','),
  )
  return [header.join(','), ...rows].join('\n')
}

/** Dispara la descarga de un archivo de texto (CSV) en el navegador. */
export function downloadTextFile(filename: string, content: string, mimeType = 'text/csv;charset=utf-8;'): void {
  const blob = new Blob([content], { type: mimeType })
  const objectUrl = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = objectUrl
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
  URL.revokeObjectURL(objectUrl)
}
