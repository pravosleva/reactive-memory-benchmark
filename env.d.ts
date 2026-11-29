declare module 'svelte/internal/client' {
  export const state: <T>(initial: T) => T
  export const mutable_source: <T>(initial: T) => T
  export const source: <T>(initial: T) => T
  export const derived: <T>(fn: () => T) => T
  export const effect: (fn: () => void) => void
  export const effect_root: (fn: () => void) => () => void
  export const get: <T>(signal: T) => T
  export const set: <T>(signal: T, value: T) => void
  export const flush: () => void
}
