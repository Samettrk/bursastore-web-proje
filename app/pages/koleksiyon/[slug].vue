<script setup lang="ts">
import type { Campaign } from '~/types/catalog'
const route = useRoute()
definePageMeta({ key: route => route.path })
const endpoint = computed(() => '/api/campaigns/' + encodeURIComponent(String(route.params.slug)))
const { data, pending, error, refresh } = await useFetch<Campaign>(endpoint)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Koleksiyon bulunamadı', fatal: true })
usePageMeta(() => data.value?.title ?? 'Koleksiyon', 'BursaStore demo vitrininden seçili taraftar ürünleri.')
</script>

<template>
  <CampaignListing :campaign="data" :pending="pending" :failed="Boolean(error)" @retry="refresh()" />
</template>
