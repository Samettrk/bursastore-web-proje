<script setup lang="ts">
import { computed } from 'vue'
import { information } from '~/data/information'
definePageMeta({ key: route => route.path })
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const article = computed(() => Object.hasOwn(information,slug.value) ? information[slug.value] : undefined)
if (!article.value) throw createError({statusCode:404,message:'Sayfa bulunamadı',fatal:true})
usePageMeta(() => article.value?.title ?? 'Bilgilendirme', () => article.value?.description ?? '')
</script>
<template>
  <div v-if="article" class="container container--narrow page-shell flow">
    <BreadcrumbTrail :items="[{label:article.title}]" /><h1>{{ article.title }}</h1>
    <section v-if="slug === 'sik-sorulan-sorular'" class="sheet flow">
      <details v-for="section in article.sections" :key="section.title"><summary>{{ section.title }}</summary><p>{{ section.body }}</p></details>
    </section>
    <article v-else class="sheet flow"><section v-for="section in article.sections" :key="section.title"><h2>{{ section.title }}</h2><p>{{ section.body }}</p></section></article>
  </div>
</template>
<style scoped>summary { cursor:pointer; font-weight:800; padding:8px 0; } article h2 { font-size:19px; margin-bottom:4px; }</style>
