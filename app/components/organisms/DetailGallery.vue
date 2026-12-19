<script setup lang="ts">
import { computed, ref, watch } from 'vue'
const props = defineProps<{ images: string[]; title: string; personalization?: { name: string; number: string } | null }>()
const index = defineModel<number>({ default:0 })
const zoom = ref(false)
const active = computed(() => props.images[index.value] || '/images/placeholder.svg')
function step(direction: number) {
  if (props.images.length) index.value = (index.value + direction + props.images.length) % props.images.length
}
watch(() => props.images, () => { index.value = 0 })
</script>
<template>
  <div class="gallery flow">
    <div class="gallery-main" @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)">
      <button class="gallery-zoom" type="button" aria-label="Ürün görselini büyüt" @click="zoom = true">
        <BaseImage :src="active" :alt="title + ' — görünüm ' + (index + 1)" eager fit="contain" />
        <span v-if="personalization && index === 1" class="jersey-preview">{{ personalization.name }}<strong>{{ personalization.number }}</strong></span>
        <span class="circle-button"><BaseIcon name="zoom-in" /></span>
      </button>
      <button v-if="images.length > 1" class="circle-button left" type="button" aria-label="Önceki görsel" @click="step(-1)"><BaseIcon name="chevron-left" /></button>
      <button v-if="images.length > 1" class="circle-button right" type="button" aria-label="Sonraki görsel" @click="step(1)"><BaseIcon name="chevron-right" /></button>
    </div>
    <div class="gallery-thumbs row">
      <button v-for="(image, i) in images" :key="image" type="button" :aria-label="'Görünüm ' + (i + 1)" :aria-pressed="index === i" @click="index = i"><BaseImage :src="image" alt="" fit="contain" /></button>
    </div>
    <ShopDialog v-if="zoom" :title="title" @close="zoom = false">
      <BaseImage :src="active" :alt="title" fit="contain" eager />
      <div class="between">
        <button class="circle-button" type="button" aria-label="Önceki büyütülmüş görsel" @click="step(-1)"><BaseIcon name="chevron-left" /></button>
        <p>{{ index + 1 }} / {{ images.length }}</p>
        <button class="circle-button" type="button" aria-label="Sonraki büyütülmüş görsel" @click="step(1)"><BaseIcon name="chevron-right" /></button>
      </div>
    </ShopDialog>
  </div>
</template>
<style scoped>
.gallery,.gallery-main { min-width:0; }.gallery { align-content:start; }.gallery-main { position:relative; }
.gallery-zoom { position:relative; display:block; width:100%; background:#f5f7f5; border:1px solid var(--color-border); border-radius:22px; padding:0; overflow:hidden; }.gallery-zoom .circle-button { position:absolute; bottom:14px; right:14px; }
.left,.right { position:absolute; top:50%; transform:translateY(-50%); }.left { left:9px; }.right { right:9px; }
.gallery-thumbs button { width:clamp(43px,7vw,74px); border:1px solid var(--color-border); border-radius:10px; background:white; padding:0; overflow:hidden; }.gallery-thumbs button[aria-pressed="true"] { border-color:var(--color-primary); }
.jersey-preview { pointer-events:none; position:absolute; top:37%; left:50%; transform:translateX(-50%); font:clamp(14px,2.4vw,27px)/1 var(--font-logo); color:white; text-shadow:0 1px 3px black,1px 0 4px black; text-align:center; }.jersey-preview strong { display:block; font-size:2.5em; }
</style>
