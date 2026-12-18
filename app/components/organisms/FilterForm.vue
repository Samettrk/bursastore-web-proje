<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ProductQuery } from '~/types/catalog'
const props = defineProps<{ filter: ProductQuery }>()
const emit = defineEmits<{ apply: [values: {size?:string; color?:string; feature?:string; tag?:string; season?:string; available?:string; min?:string; max?:string}] }>()
const size = ref(''), color = ref(''), feature = ref(''), tag = ref(''), season = ref(''), available = ref(false), min = ref(''), max = ref('')
watch(() => props.filter, next => {
  size.value = next.size ?? ''; color.value = next.color ?? ''; feature.value = next.feature ?? ''; tag.value = next.tag ?? ''; season.value = next.season ?? ''; available.value = next.available === '1'
  min.value = String(next.min ?? ''); max.value = String(next.max ?? '')
}, { immediate:true })
const options = (values: string[]) => values.map(value => ({ value, label: value }))
function submit() { emit('apply', { size:size.value || undefined, color:color.value || undefined, feature: feature.value || undefined, tag:tag.value || undefined, season:season.value || undefined, available:available.value ? '1' : undefined, min:min.value || undefined, max:max.value || undefined }) }
function clearAll() { size.value = ''; color.value = ''; feature.value = ''; tag.value = ''; season.value = ''; available.value = false; min.value = ''; max.value = ''; submit() }
</script>
<template>
  <form class="form-stack" @submit.prevent="submit">
    <h2>Filtrele</h2>
    <BaseLabel for="filter-size">Beden</BaseLabel><BaseSelect id="filter-size" v-model="size" placeholder="Tüm Bedenler" :options="options(['XS','S','M','L','XL','2XL','3XL','4XL','5XL','Standart'])" />
    <BaseLabel for="filter-color">Renk</BaseLabel><BaseSelect id="filter-color" v-model="color" placeholder="Tüm Renkler" :options="options(['Yeşil','Yeşil-Beyaz','Beyaz','Siyah','Mavi','Lacivert','Gri','Haki','Krem','Kırmızı'])" />
    <BaseLabel for="filter-feature">Özellik</BaseLabel><BaseSelect id="filter-feature" v-model="feature" placeholder="Tüm Özellikler" :options="options(['KİŞİSELLEŞTİRİLEBİLİR','REKLAMSIZ'])" />
    <BaseLabel for="filter-season">Sezon</BaseLabel><BaseSelect id="filter-season" v-model="season" placeholder="Tüm Sezonlar" :options="options(['2026-2027','2025-2026','2024-2025','2023-2024'])" />
    <BaseLabel for="filter-tag">Etiket</BaseLabel><BaseSelect id="filter-tag" v-model="tag" placeholder="Tüm Etiketler" :options="[{value:'indirimli',label:'İndirimli'},{value:'yeni',label:'Yeni'},{value:'firsat',label:'Fırsat'},{value:'hizli-kargo',label:'Hızlı Kargo'}]" />
    <label for="filter-min">En az fiyat</label><input id="filter-min" v-model="min" type="number" min="0" step=".01" :max="max || undefined" />
    <label for="filter-max">En çok fiyat</label><input id="filter-max" v-model="max" type="number" :min="min || 0" step=".01" />
    <BaseCheckbox v-model="available">Sadece stoktakiler</BaseCheckbox>
    <BaseButton type="submit">Uygula</BaseButton><BaseButton variant="secondary" @click="clearAll">Temizle</BaseButton>
  </form>
</template>
