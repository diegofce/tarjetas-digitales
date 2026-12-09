import { useMemo, useState } from 'react'
import { Copy, Download } from 'lucide-react'
import { guests } from '../../data/guests'
import { eventConfig } from '../../config/event.config'
import { buildGuestLink, copyToClipboard } from '../../services/linkGenerator'
import { buildGuestLinksCsv, downloadTextFile } from '../../services/csvExport'
import { Button } from '../common/Button'
import styles from './GuestLinkManager.module.css'

/**
 * Herramienta administrativa local para generar, copiar y exportar los
 * enlaces individuales de cada invitado.
 *
 * Se activa con `?admin=1` en la URL. NO es un mecanismo de seguridad ni
 * requiere autenticación: según la especificación del proyecto, GitHub
 * Pages no ofrece una base de datos privada, por lo que el registro de
 * invitados ya es visible para quien inspeccione el bundle publicado.
 * Esta pantalla solo evita tener que construir los enlaces a mano.
 */
export function GuestLinkManager() {
  const [baseUrl, setBaseUrl] = useState(eventConfig.baseUrl)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const links = useMemo(() => guests.map((guest) => ({ guest, url: buildGuestLink(guest, baseUrl) })), [baseUrl])

  const pendingConfirmationCount = guests.filter((guest) => !guest.maxGuestsConfirmed).length

  const handleCopy = async (id: string, url: string) => {
    const didCopy = await copyToClipboard(url)
    setCopiedId(didCopy ? id : null)
    if (didCopy) window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1800)
  }

  const handleExportCsv = () => {
    downloadTextFile('invitados-sara-luisa.csv', buildGuestLinksCsv(links))
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Generador de enlaces — Primera Comunión de Sara y Luisa</h1>
        <p>Herramienta administrativa local. No es pública ni requiere confirmarse como segura.</p>
        {pendingConfirmationCount > 0 ? (
          <p className={styles.warning}>
            {pendingConfirmationCount} invitación(es) tienen el número de acompañantes pendiente de confirmar con la
            familia (ver columna "Acompañantes").
          </p>
        ) : null}
      </header>

      <label className={styles.baseUrlField}>
        URL base de publicación
        <input
          type="text"
          value={baseUrl}
          onChange={(event) => setBaseUrl(event.target.value)}
          placeholder="https://usuario.github.io/sara-luisa-comunion/"
        />
      </label>

      <div className={styles.actions}>
        <Button variant="outline" icon={<Download size={16} aria-hidden="true" />} onClick={handleExportCsv}>
          Exportar CSV
        </Button>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Invitado</th>
            <th>Acompañantes</th>
            <th>Enlace</th>
            <th aria-label="Acciones" />
          </tr>
        </thead>
        <tbody>
          {links.map(({ guest, url }) => (
            <tr key={guest.id}>
              <td>
                {guest.honorific} {guest.name}
              </td>
              <td>
                {guest.maxGuests}
                {!guest.maxGuestsConfirmed ? <span className={styles.pendingBadge}>por confirmar</span> : null}
              </td>
              <td className={styles.linkCell}>
                <code>{url}</code>
              </td>
              <td>
                <Button variant="ghost" icon={<Copy size={14} aria-hidden="true" />} onClick={() => handleCopy(guest.id, url)}>
                  {copiedId === guest.id ? 'Copiado' : 'Copiar'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
