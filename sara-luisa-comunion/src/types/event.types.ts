/**
 * Tipos relacionados con la información oficial del evento.
 * Esta información se centraliza en `src/config/event.config.ts`
 * y no debe duplicarse en otros archivos.
 */

/** Ubicación física con su dirección completa para búsquedas en Google Maps. */
export interface EventLocation {
  /** Nombre del lugar (por ejemplo, el nombre del santuario). */
  name: string
  /** Dirección completa, lista para usarse en una búsqueda de Google Maps. */
  address: string
  /** Ciudad, departamento/estado y país. */
  cityLine: string
}

/** Datos oficiales e inmutables del evento, centralizados en una sola fuente. */
export interface EventConfig {
  /** Nombres de las protagonistas, en el orden oficial. */
  celebrantsNames: [string, string]
  /** Apellido familiar compartido por las protagonistas. */
  familyName: string
  /** Nombre del tipo de evento (p. ej. "Primera Comunión"). */
  eventName: string
  /** Fecha del evento en formato legible, ya formateada para mostrarse. */
  dateLabel: string
  /** Fecha en formato ISO (solo fecha) para cálculos o integraciones futuras. */
  isoDate: string
  /** Hora de la ceremonia, ya formateada para mostrarse (p. ej. "10:00 a. m."). */
  timeLabel: string
  /** Lugar y dirección de la ceremonia religiosa. */
  ceremony: EventLocation
  /** Lugar de la recepción y enlace de ubicación confirmado por la familia. */
  reception: { name: string; mapsUrl: string }
  /** Descripción breve de la recepción (p. ej. "Almuerzo"). */
  receptionDescription: string
  /** Número de WhatsApp oficial para confirmar asistencia, en formato internacional sin signos. */
  whatsappNumber: string
  /** Mensaje principal de bienvenida mostrado en la invitación. */
  mainMessage: string
  /** Mensaje de despedida mostrado al final de la invitación. */
  farewellMessage: string
  /** Fecha y hora exactas de la ceremonia en ISO 8601 con el offset de Colombia (UTC-5), para la cuenta regresiva. No duplica `dateLabel`/`timeLabel`: esos son solo su representación textual. */
  ceremonyDateTimeIso: string
  /** URL base pública de la aplicación, usada para construir enlaces individuales. */
  baseUrl: string
  /** Nombre del parámetro de consulta usado para identificar al invitado. */
  guestQueryParam: string
}
