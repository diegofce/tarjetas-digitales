import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { buildWhatsappConfirmationUrl } from '../../services/whatsapp.service'
import { SectionContainer } from '../common/SectionContainer'
import { OrnamentalDivider } from '../common/OrnamentalDivider'
import { Button } from '../common/Button'
import styles from './RsvpWhatsApp.module.css'

export interface RsvpWhatsAppProps {
  /** Nombre real del invitado, si fue resuelto desde el enlace (`?g=`). */
  guestName?: string
}

/**
 * Botón de confirmación de asistencia por WhatsApp.
 *
 * La confirmación ocurre cuando el invitado envía el mensaje desde WhatsApp;
 * esta aplicación no registra ni almacena respuestas (no hay backend).
 */
export function RsvpWhatsApp({ guestName }: RsvpWhatsAppProps) {
  const [isOpening, setIsOpening] = useState(false)

  const handleConfirm = () => {
    setIsOpening(true)
    const url = buildWhatsappConfirmationUrl(guestName)
    window.open(url, '_blank', 'noopener,noreferrer')
    window.setTimeout(() => setIsOpening(false), 1200)
  }

  return (
    <SectionContainer id="confirmacion" eyebrow="Tu presencia es un regalo" title="Confirma tu asistencia">
      <OrnamentalDivider />
      <p className={styles.helper}>
        {guestName
          ? `Escríbenos por WhatsApp, ${guestName}, para avisarnos que nos acompañarás.`
          : 'Escríbenos por WhatsApp para avisarnos que nos acompañarás.'}
      </p>
      <Button icon={<MessageCircle size={18} aria-hidden="true" />} onClick={handleConfirm} disabled={isOpening}>
        {isOpening ? 'Abriendo WhatsApp…' : 'Confirmar por WhatsApp'}
      </Button>
    </SectionContainer>
  )
}
