<script setup lang="ts">
// BaseImage (Atom): Tüm görseller için ortak bileşen.
// - Tembel yükleme (loading="lazy") ile performans
// - Görsel yüklenemezse yer tutucu (placeholder) gösterir, bozuk görsel ikonu çıkmaz
// - "ratio" ile sabit en-boy oranı korunur (sayfa kayması olmaz)
import { ref, watch } from 'vue'
import type { CSSProperties, PropType } from 'vue'

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  ratio: { type: String, default: '1 / 1' },
  fit: { type: String as PropType<CSSProperties['objectFit']>, default: 'contain' }, // contain | cover
  eager: { type: Boolean, default: false }, // İlk ekranda görünen görseller için hemen yükle
  rounded: { type: Boolean, default: false }
})

const FALLBACK = '/images/placeholder.svg'
// Daha önce kaydedilmiş sepet ve siparişlerin ürün görseli adreslerini koru.
function productImage(src: string) {
  return src.replace(/^(\/images\/products\/[^/]+)\.svg$/, '$1.webp')
}
const currentSrc = ref(productImage(props.src))
const hasError = ref(false)

// src değişirse (galeride başka görsele geçince) hata durumunu sıfırla
watch(() => props.src, (value) => {
  currentSrc.value = productImage(value)
  hasError.value = false
})

function onError () {
  if (!hasError.value) {
    hasError.value = true
    currentSrc.value = FALLBACK
  }
}
</script>

<template>
  <div class="image" :class="{ 'image--rounded': rounded }" :style="{ aspectRatio: ratio }">
    <img
      class="image__img"
      :src="currentSrc"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      :style="{ objectFit: fit }"
      @error="onError"
    >
  </div>
</template>

<style scoped>
.image {
  position: relative;
  width: 100%;
  overflow: hidden;
}
.image--rounded {
  border-radius: var(--radius-md);
}
.image__img {
  width: 100%;
  height: 100%;
}
</style>
