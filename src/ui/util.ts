// Pequeñas utilidades de presentación.

/** Notación en español: R rey, D dama, T torre, A alfil, C caballo. */
export function es(san: string): string {
  return san.replace(/[KQRBN]/g, (c) => ({ K: 'R', Q: 'D', R: 'T', B: 'A', N: 'C' })[c]!)
}

/** Convierte notación inglesa dentro de un texto ya escrito (por si acaso). */
export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export function download(name: string, content: string, type: string) {
  const blob = new Blob([content], { type })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  document.body.appendChild(a)
  a.click()
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 1000)
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Evento diario en el calendario (iPhone y Android lo abren con su app de Calendario). */
export function reminderIcs(name: string, hour: number, minute: number): string {
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute)
  if (start < now) start.setDate(start.getDate() + 1)
  const local = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`
  const end = new Date(start.getTime() + 60 * 60000)
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const url = location.href.split('#')[0]
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mi entrenador de Ajedrez//ES', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:entrenador-ajedrez-${name.toLowerCase()}@local`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${local(start)}`,
    `DTEND:${local(end)}`,
    'RRULE:FREQ=DAILY',
    `SUMMARY:♟ Entrenamiento de ajedrez (${name})`,
    `DESCRIPTION:Tu hora de ajedrez. Abre la app: ${url}`,
    `URL:${url}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Hora de entrenar ajedrez', 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n')
}

export function fmtDay(day: number): string {
  const d = new Date(day * 86400000)
  return `${d.getUTCDate()}/${d.getUTCMonth() + 1}`
}
