import type { FavoriteChanges } from '~/types/session'

export function applyFavoriteChanges(ids: number[], { added, removed }: FavoriteChanges) {
  const excluded = new Set(removed)
  return [...new Set([...added, ...ids])].filter(id => !excluded.has(id))
}
