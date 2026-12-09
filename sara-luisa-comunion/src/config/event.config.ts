import type { EventConfig } from '../types/event.types'

/**
 * Configuración oficial y centralizada del evento.
 *
 * Esta es la ÚNICA fuente de verdad para los datos de Sara y Luisa.
 * Ningún componente debe repetir estos valores de forma literal: deben
 * importarse siempre desde aquí.
 *
 * Nota sobre la hora: el documento maestro original indicaba 11:00 a. m.,
 * pero fue corregida oficialmente a 10:00 a. m. por la familia.
 */
export const eventConfig: EventConfig = {
  celebrantsNames: ['Sara', 'Luisa'],
  familyName: 'Chacón',
  eventName: 'Primera Comunión',
  dateLabel: '20 de diciembre de 2026',
  isoDate: '2026-12-20',
  timeLabel: '10:00 a. m.',
  ceremony: {
    name: 'Santuario de Nuestra Señora del Rosario de Las Lajas',
    address: 'Santuario de Nuestra Señora del Rosario de Las Lajas, Ipiales, Nariño, Colombia',
    cityLine: 'Ipiales, Nariño, Colombia',
  },
  reception: {
    name: 'Recepción',
    address: 'Carrera 6ta C # 28-150, Ipiales, Nariño, Colombia',
    cityLine: 'Ipiales, Nariño, Colombia',
  },
  receptionDescription: 'Almuerzo',
  whatsappNumber: '+573163817361',
  mainMessage:
    'Hay momentos que iluminan el corazón y permanecen para siempre en nuestra memoria. ' +
    'Hoy queremos compartir contigo la alegría de un día lleno de fe, amor y bendiciones. ' +
    'Acompáñanos a celebrar este hermoso encuentro con Jesús y a ser parte de un recuerdo ' +
    'que guardaremos para toda la vida.',
  farewellMessage:
    'Gracias por acompañarnos y ser parte de este día tan especial. ' +
    'Que Dios bendiga siempre nuestros hogares y nos permita seguir compartiendo ' +
    'momentos llenos de amor y alegría.',
  // Colombia no observa horario de verano: el offset -05:00 es válido todo el año.
  ceremonyDateTimeIso: '2026-12-20T10:00:00-05:00',
  // Debe ajustarse al publicar: normalmente `https://<usuario>.github.io/sara-luisa-comunion/`.
  baseUrl: typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '/',
  guestQueryParam: 'g',
}
