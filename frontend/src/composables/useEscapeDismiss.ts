import { onBeforeUnmount, toValue, watch, type MaybeRefOrGetter } from 'vue'

type EscapeEntry = { id: number; dismiss: () => void }
const entries: EscapeEntry[] = []
let nextId = 0
let listening = false

function remove(id: number) {
  const index = entries.findIndex((entry) => entry.id === id)
  if (index >= 0) entries.splice(index, 1)
  if (!entries.length && listening) {
    window.removeEventListener('keydown', onKeydown, true)
    listening = false
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || event.defaultPrevented) return
  const top = entries.at(-1)
  if (!top) return
  event.preventDefault()
  event.stopPropagation()
  top.dismiss()
}

export function useEscapeDismiss(active: MaybeRefOrGetter<boolean>, dismiss: () => void) {
  const id = ++nextId
  let registered = false
  const stop = watch(
    () => toValue(active),
    (enabled) => {
      if (enabled && !registered) {
        if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return
        entries.push({ id, dismiss })
        registered = true
        if (!listening) {
          window.addEventListener('keydown', onKeydown, true)
          listening = true
        }
      } else if (!enabled && registered) {
        remove(id)
        registered = false
      }
    },
    { immediate: true },
  )
  onBeforeUnmount(() => {
    stop()
    if (registered) remove(id)
  })
}
