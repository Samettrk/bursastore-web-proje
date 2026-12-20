<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import type { ProductFacets, ProductQuery } from '~/types/catalog'
const props = defineProps<{ filter: ProductQuery; facets?: ProductFacets }>()
const emit = defineEmits<{ apply: [values: {size?:string; color?:string; feature?:string; tag?:string; season?:string; available?:string; min?:string; max?:string}] }>()
const formId = useId()
const size = ref(''), color = ref(''), feature = ref(''), tags = ref<string[]>([]), season = ref(''), available = ref(false), min = ref(''), max = ref('')
watch(() => props.filter, next => {
  size.value = next.size ?? ''; color.value = next.color ?? ''; feature.value = next.feature ?? ''; tags.value = next.tag?.split(',').filter(Boolean) ?? []; season.value = next.season ?? ''; available.value = next.available === '1'
  min.value = String(next.min ?? ''); max.value = String(next.max ?? '')
}, { immediate:true })
const tagLabels: Record<string, string> = { indirimli:'İndirimli', videolu:'Videolu Ürünler', yeni:'Yeni', firsat:'Fırsat', 'hizli-kargo':'Hızlı Kargo' }
function options(values: string[] = [], selected?: string, labels?: Record<string, string>) {
  const visible = selected && !values.includes(selected) ? [...values, selected] : values
  return visible.map(value => ({ value, label: labels?.[value] ?? value }))
}
const sizeOptions = computed(() => options(props.facets?.sizes, props.filter.size))
const colorOptions = computed(() => options(props.facets?.colors, props.filter.color))
const featureOptions = computed(() => options(props.facets?.features, props.filter.feature))
const seasonOptions = computed(() => options(props.facets?.seasons, props.filter.season))
const tagOptions = computed(() => options([...new Set([...(props.facets?.tags ?? []), ...tags.value])], undefined, tagLabels))
function setTag(value: string, checked: boolean) {
  tags.value = checked ? [...new Set([...tags.value, value])] : tags.value.filter(tag => tag !== value)
}
function submit() { emit('apply', { size:size.value || undefined, color:color.value || undefined, feature: feature.value || undefined, tag:tags.value.join(',') || undefined, season:season.value || undefined, available:available.value ? '1' : undefined, min:min.value || undefined, max:max.value || undefined }) }
function clearAll() { size.value = ''; color.value = ''; feature.value = ''; tags.value = []; season.value = ''; available.value = false; min.value = ''; max.value = ''; submit() }
</script>
<template>
  <form class="form-stack" @submit.prevent="submit">
    <template v-if="sizeOptions.length">
      <BaseLabel :for="`${formId}-size`">Beden</BaseLabel><BaseSelect :id="`${formId}-size`" v-model="size" placeholder="Tüm Bedenler" :options="sizeOptions" />
    </template>
    <template v-if="colorOptions.length">
      <BaseLabel :for="`${formId}-color`">Renk</BaseLabel><BaseSelect :id="`${formId}-color`" v-model="color" placeholder="Tüm Renkler" :options="colorOptions" />
    </template>
    <template v-if="featureOptions.length">
      <BaseLabel :for="`${formId}-feature`">Özellik</BaseLabel><BaseSelect :id="`${formId}-feature`" v-model="feature" placeholder="Tüm Özellikler" :options="featureOptions" />
    </template>
    <template v-if="seasonOptions.length">
      <BaseLabel :for="`${formId}-season`">Sezon</BaseLabel><BaseSelect :id="`${formId}-season`" v-model="season" placeholder="Tüm Sezonlar" :options="seasonOptions" />
    </template>
    <fieldset v-if="tagOptions.length" class="form-stack sheet">
      <legend>Ürün etiketleri</legend>
      <BaseCheckbox v-for="option in tagOptions" :key="option.value" :model-value="tags.includes(option.value)" @update:model-value="setTag(option.value, $event)">{{ option.label }}</BaseCheckbox>
    </fieldset>
    <label :for="`${formId}-min`">En az fiyat</label><input :id="`${formId}-min`" v-model="min" type="number" min="0" step=".01" :max="max || undefined" />
    <label :for="`${formId}-max`">En çok fiyat</label><input :id="`${formId}-max`" v-model="max" type="number" :min="min || 0" step=".01" />
    <BaseCheckbox v-model="available">Sadece stoktakiler</BaseCheckbox>
    <BaseButton type="submit">Uygula</BaseButton><BaseButton variant="secondary" @click="clearAll">Temizle</BaseButton>
  </form>
</template>
