// Navegación sencilla: pestañas y una pila de pantallas (el botón «atrás» del móvil funciona).
import { useEffect, useState } from 'preact/hooks'
import type { Task } from '../data/planner'
import type { PracticeGame } from '../book/types'

export type Tab = 'hoy' | 'libro' | 'entrenar' | 'jugar' | 'progreso'

export type Screen =
  | { kind: 'chapter'; id: string; block?: string }
  | { kind: 'trainer'; title: string; load: () => Promise<Task[]>; mode?: 'normal' | 'test' | 'exam'; chapterId?: string; block?: string; short?: boolean }
  | { kind: 'game'; practice?: PracticeGame; chapterId?: string; block?: string; exam?: 'queen' | 'game' }
  | { kind: 'review'; gameId: string; block?: string }
  | { kind: 'week'; block?: string }
  | { kind: 'settings' }
  | { kind: 'exam' }

let tab: Tab = 'hoy'
let stack: Screen[] = []
const subs = new Set<() => void>()
let v = 0
const emit = () => { v++; subs.forEach((s) => s()) }

export function useNav() {
  const [, set] = useState(v)
  useEffect(() => {
    const l = () => set(v)
    subs.add(l)
    return () => { subs.delete(l) }
  }, [])
  return { tab, top: stack[stack.length - 1] as Screen | undefined }
}

export function setTab(t: Tab) {
  while (stack.length) back(true)
  tab = t
  emit()
  window.scrollTo(0, 0)
}

export function push(s: Screen) {
  stack.push(s)
  history.pushState({ depth: stack.length }, '')
  emit()
  window.scrollTo(0, 0)
}

/** Vuelve atrás una pantalla. */
export function back(silent = false) {
  if (!stack.length) return
  if (!silent) { history.back(); return }
  stack.pop()
  emit()
}

/** Sustituye la pantalla de arriba (sin añadir historial). */
export function replace(s: Screen) {
  stack[stack.length - 1] = s
  emit()
}

window.addEventListener('popstate', () => {
  if (stack.length) {
    stack.pop()
    emit()
    window.scrollTo(0, 0)
  }
})
