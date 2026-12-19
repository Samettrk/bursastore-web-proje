<script setup lang="ts">
import { ref } from 'vue'
import type { Banner } from '~/types/catalog'
const props = defineProps<{ slides: Banner[] }>()
const current = ref(0)
const held = ref(false)
let start = 0
function go(index: number) {
  if (props.slides.length) current.value = (index + props.slides.length) % props.slides.length
}
const { paused, restart } = useAutoplay(() => { if (!held.value) go(current.value + 1) })
function move(index: number) { go(index); restart() }
const swipe = (event: PointerEvent) => { if (Math.abs(event.clientX - start) > 55) move(current.value + (event.clientX < start ? 1 : -1)) }
</script>
<template>
  <section v-if="slides.length" class="hero-campaign" aria-label="Kampanyalar" aria-roledescription="karusel" @mouseenter="held = true" @mouseleave="held = false" @keydown.left.prevent="move(current - 1)" @keydown.right.prevent="move(current + 1)">
    <article v-for="(slide, index) in slides" :key="slide.id" v-show="index === current" class="slide" @pointerdown="start = $event.clientX" @pointerup="swipe">
      <div class="hero-copy">
        <p>{{ slide.eyebrow }}</p><h2>{{ slide.title }}</h2><p class="hero-subtitle">{{ slide.subtitle }}</p>
        <BaseButton :to="slide.to" variant="secondary"><template #trailing><BaseIcon name="arrow-right" :size="20" /></template>{{ slide.cta }}</BaseButton>
      </div>
      <img :src="slide.image" alt="" :loading="index ? 'lazy' : 'eager'" :fetchpriority="index === 0 ? 'high' : undefined" width="1200" height="800" />
    </article>
    <button class="circle-button hero-previous" type="button" aria-label="Önceki kampanya" @click="move(current - 1)"><BaseIcon name="chevron-left" /></button>
    <button class="circle-button hero-next" type="button" aria-label="Sonraki kampanya" @click="move(current + 1)"><BaseIcon name="chevron-right" /></button>
    <div class="hero-pages">
      <button v-for="(slide, index) in slides" :key="slide.id" type="button" :aria-label="slide.title" :aria-current="index === current ? 'true' : undefined" @click="move(index)" />
      <button class="rotation" :aria-label="paused ? 'Otomatik geçişi başlat' : 'Otomatik geçişi durdur'" type="button" @click="paused = !paused"><BaseIcon :name="paused ? 'play' : 'pause'" :size="14" /></button>
    </div>
  </section>
</template>
<style scoped>
.hero-campaign { position:relative; isolation:isolate; overflow:hidden; border-radius:7px; color:white; background:#103c27; }
.slide { min-height:clamp(230px,37vw,510px); display:grid; grid-template-columns:42% 58%; background:linear-gradient(135deg,#113e29,#1e6041); }
.hero-copy { display:flex; flex-direction:column; justify-content:center; align-items:flex-start; padding:clamp(20px,6.8vw,98px) 3px; padding-left:clamp(76px,6.8vw,98px); gap:10px; }
.hero-copy h2 { font: 400 clamp(35px,6.3vw,94px)/.95 var(--font-logo); text-transform:uppercase; text-wrap:balance; }
.hero-copy p:first-child { font:400 clamp(14px,2.9vw,42px)/1 var(--font-logo); opacity:.91; }
.hero-subtitle { font-size:clamp(11px,1.25vw,17px); }
.hero-copy :deep(.btn) { margin-top:8px; color:#15241a; background:white; }
.slide img { width:100%; height:100%; object-fit:cover; min-height:0; object-position:center; }
.hero-previous,.hero-next { position:absolute; top:50%; transform:translateY(-50%); color:#0b5530; }
.hero-previous { left:clamp(9px,2.7vw,38px); } .hero-next { right:clamp(9px,2.7vw,38px); }
.hero-pages { position:absolute; bottom:12px; left:50%; transform:translateX(-50%); display:flex; align-items:center; gap:7px; }
.hero-pages button { width:10px; height:10px; border:1px solid white; background:#123a26; border-radius:30px; padding:0; }
.hero-pages button[aria-current] { width:22px; background:white; }
.hero-pages .rotation { display:grid; place-items:center; width:23px; height:23px; color:white; }
@media(max-width:640px) { .slide { min-height:176px; grid-template-columns:47% 53%; } .hero-copy { padding:16px 0 26px 15px; gap:5px; } .hero-copy h2 { font-size:clamp(24px,7.5vw,38px); } .hero-subtitle,.hero-previous,.hero-next { display:none; } .hero-copy :deep(.btn) { min-height:0; padding:6px 9px; font-size:10px; } .hero-pages { bottom:4px; } }
</style>
