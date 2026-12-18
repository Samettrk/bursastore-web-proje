<script setup lang="ts">
import { computed } from 'vue'
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)
usePageMeta(() => missing.value ? 'Sayfa Bulunamadı' : 'Bir Hata Oluştu','BursaStore demo durum sayfası.')
</script>
<template>
  <NuxtLayout name="default">
    <div class="container container--narrow page-shell">
      <StatePanel :title="missing ? '404 · Sayfa Bulunamadı' : 'Bir Hata Oluştu'" :message="missing ? 'Aradığınız sayfayı bulamadık.' : 'İşlem sırasında sorun oluştu. Ana sayfadan tekrar deneyin.'" error>
        <BaseButton @click="clearError({redirect:'/'})">Anasayfaya Dön</BaseButton>
      </StatePanel>
    </div>
  </NuxtLayout>
</template>
