import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

export function usePageMeta(title: MaybeRefOrGetter<string>, description: MaybeRefOrGetter<string>, image?: MaybeRefOrGetter<string>) {
  useSeoMeta({
    title: () => toValue(title),
    description: () => toValue(description),
    ogTitle: () => toValue(title),
    ogDescription: () => toValue(description),
    ogImage: () => image ? toValue(image) : '/images/brand/emblem.svg',
    ogType: 'website'
  })
}
