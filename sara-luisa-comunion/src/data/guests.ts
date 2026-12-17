import type { Guest } from '../types/guest.types'

/**
 * Registro oficial de invitados a la Primera Comunión de Sara y Luisa Chacón.
 *
 * Origen: lista de invitados entregada por la familia (21 registros/grupos
 * familiares). Los nombres fueron corregidos ortográficamente respecto al
 * texto original (tildes y errores de tipeo), conservando el significado.
 *
 * REGLAS IMPORTANTES:
 * - `maxGuests` es la cantidad de personas que cubre ESE enlace (titular +
 *   acompañantes mencionados), no el total de asistentes del evento.
 * - La lista original decía "e hijos"/"sra e hijos" (plural, sin cantidad
 *   exacta) para Claudia Ximena Guevara y Óscar Guevara; la familia
 *   confirmó directamente las cantidades (ver `notes` de cada registro),
 *   por lo que ambos quedan con `maxGuestsConfirmed: true`.
 * - Hay dos invitados llamados "Richard Vallejos" (uno como "Sr" y otro
 *   como "Joven"); la familia confirmó que son dos personas distintas,
 *   no un duplicado.
 */
export const guests: Guest[] = [
  {
    id: 'CHA9K2',
    name: 'Álvaro Chacón',
    honorific: 'Sr.',
    maxGuests: 1,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'EST4RT',
    name: 'Rosa Alicia Estacio',
    honorific: 'Sra.',
    maxGuests: 1,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'ROS7MX',
    name: 'Edward Nicolás Rosales',
    honorific: 'Joven',
    maxGuests: 1,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'ROS4JS',
    name: 'Jesús Rosales y señora',
    honorific: 'Sr.',
    maxGuests: 2,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'GUE2AN',
    name: 'Ana María Guevara',
    honorific: 'Sra.',
    maxGuests: 1,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'GUE5CX',
    name: 'Claudia Ximena Guevara e hijos',
    honorific: 'Sra.',
    maxGuests: 3,
    maxGuestsConfirmed: true,
    notes: 'Confirmado por la familia: titular + 2 acompañantes.',
    invitationStatus: 'pendiente',
  },
  {
    id: 'GUE8OS',
    name: 'Óscar Guevara, sra e hijos',
    honorific: 'Sr.',
    maxGuests: 4,
    maxGuestsConfirmed: true,
    notes: 'Confirmado por la familia: titular + 3 acompañantes.',
    invitationStatus: 'pendiente',
  },
  {
    id: 'TUL3AC',
    name: 'Angie Camila Tulcán',
    honorific: 'Srta.',
    maxGuests: 1,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'LOP2DL',
    name: 'Daniel López',
    honorific: 'Joven',
    maxGuests: 1,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'VAL6RF',
    name: 'Richard Vallejos, sra e hija',
    honorific: 'Sr.',
    maxGuests: 3,
    maxGuestsConfirmed: true,
    notes: 'Confirmado por la familia: es una persona distinta del "Joven Richard Vallejos" (id VAL6RJ), no un duplicado.',
    invitationStatus: 'pendiente',
  },
  {
    id: 'VAL6RJ',
    name: 'Richard Vallejos, sra e hijo',
    honorific: 'Joven',
    maxGuests: 3,
    maxGuestsConfirmed: true,
    notes: 'Confirmado por la familia: es una persona distinta del "Sr. Richard Vallejos" (id VAL6RF), no un duplicado.',
    invitationStatus: 'pendiente',
  },
  {
    id: 'GON4CG',
    name: 'Carolina González e hija',
    honorific: 'Srta.',
    maxGuests: 2,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'JAR9GL',
    name: 'Guillermo Jaramillo y sra.',
    honorific: 'Sr.',
    maxGuests: 2,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'FLO2DV',
    name: 'David Flórez, sra e hijo',
    honorific: 'Sr.',
    maxGuests: 3,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'GOM7VC',
    name: 'Vicente Gómez, sra e hijo',
    honorific: 'Sr.',
    maxGuests: 3,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'VAL3MV',
    name: 'Mauricio Vallejos y señora',
    honorific: 'Sr.',
    maxGuests: 2,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'ROD5JR',
    name: 'José Rodríguez, sra e hijo',
    honorific: 'Sr.',
    maxGuests: 3,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'ROD8GR',
    name: 'Guillermo Rodríguez',
    honorific: 'Sr.',
    maxGuests: 1,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'VAL1YM',
    name: 'Yilmar Vallejos',
    honorific: 'Joven',
    maxGuests: 1,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'REY6YJ',
    name: 'Yessica Rey e hija',
    honorific: 'Sra.',
    maxGuests: 2,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
  {
    id: 'MUE4JV',
    name: 'Javier Mueses',
    honorific: 'Sr.',
    maxGuests: 1,
    maxGuestsConfirmed: true,
    invitationStatus: 'pendiente',
  },
]
