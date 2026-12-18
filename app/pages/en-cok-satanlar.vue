<script setup lang="ts">
import type { Campaign } from '~/types/catalog'
const { data, pending, error, refresh } = await useFetch<Campaign>('/api/campaigns/en-cok-satanlar')
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Koleksiyon bulunamadı', fatal: true })
usePageMeta(() => data.value?.title ?? 'Koleksiyon', 'BursaStore demo vitrininden seçili taraftar ürünleri.')
</script>

<template>
  <CampaignListing :campaign="data" :pending="pending" :failed="Boolean(error)" @retry="refresh()" />
</template>
