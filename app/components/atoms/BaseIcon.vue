<script setup lang="ts">
// BaseIcon (Atom): Projedeki tüm ikonları tek bir yerden çizen SVG bileşeni.
// Kullanım: <BaseIcon name="search" :size="20" />
// Harici ikon kütüphanesi yerine basit SVG path'leri kullanılır (bağımlılık yok).
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 22 },
  strokeWidth: { type: [Number, String], default: 1.6 },
  // Ekran okuyucu için açıklama; verilmezse ikon dekoratif kabul edilir
  label: { type: String, default: '' }
})

// Yardımcı fonksiyonlar: daire ve yuvarlatılmış dikdörtgen path'leri üretir
const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
const rect = (x: number, y: number, w: number, h: number, r = 0) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`

// Çizgi (stroke) tabanlı ikonlar
const strokeIcons: Record<string,string> = {
  menu: 'M3 6h18M3 12h18M3 18h18',
  search: `${circle(11, 11, 7)}M16.5 16.5L21 21`,
  close: 'M6 6l12 12M18 6L6 18',
  user: `${circle(12, 8, 4)}M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7`,
  star: 'M12 2.8l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.6l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8z',
  bag: 'M5 8h14l-1 13H6L5 8zM9 8V6a3 3 0 0 1 6 0v2',
  heart: 'M12 20.5s-8-5-8-10.7A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z',
  truck: `M1.5 5.5h12.5v10H1.5zM14 9h4l3.5 3.5v3H14${circle(5.5, 18, 2)}${circle(17.5, 18, 2)}`,
  'map-pin': `M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z${circle(12, 10, 2.5)}`,
  'package-search': `M20 8l-8-4.5L4 8v8l8 4.5M4 8l8 4.5L20 8M12 12.5V20.5${circle(18, 17, 2.6)}M20 19l2 2`,
  box: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
  'chevron-left': 'M15 18l-6-6 6-6',
  'chevron-right': 'M9 6l6 6-6 6',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-up': 'M18 15l-6-6-6 6',
  'arrow-right': 'M5 12h14M13 6l6 6-6 6',
  'arrow-left': 'M19 12H5M11 6l-6 6 6 6',
  'arrow-up': 'M12 19V5M6 11l6-6 6 6',
  filter: 'M3 5h18l-7 8v6l-4 2v-8L3 5z',
  sort: 'M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4',
  'grid-3': 'M6 4v16M12 4v16M18 4v16',
  'grid-4': 'M4 4v16M9.3 4v16M14.7 4v16M20 4v16',
  'grid-2': 'M8 4v16M16 4v16',
  'grid-1': 'M12 4v16',
  share: 'M12 15V3M7 8l5-5 5 5M5 12v8h14v-8',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  play: 'M8 5l11 7-11 7z',
  pause: 'M9 5v14M15 5v14',
  check: 'M5 12.5l4.5 4.5L19 7',
  eye: `M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z${circle(12, 12, 3)}`,
  'eye-off': 'M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2',
  lock: `${rect(5, 11, 14, 10, 2)}M8 11V7a4 4 0 0 1 8 0v4`,
  card: `${rect(2, 5, 20, 14, 2)}M2 10h20M6 15h4`,
  refresh: 'M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5',
  phone: 'M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7 9.3a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.9 2.1z',
  mail: `${rect(3, 5, 18, 14, 2)}M3 7l9 6 9-6`,
  info: `${circle(12, 12, 9)}M12 8h.01M11 12h1v5h1`,
  alert: 'M12 3l10 18H2L12 3zM12 10v5M12 18h.01',
  home: 'M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6',
  logout: 'M15 4h4v16h-4M10 17l5-5-5-5M15 12H3',
  edit: 'M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4',
  'zoom-in': `${circle(11, 11, 7)}M16.5 16.5L21 21M11 8v6M8 11h6`,
  ruler: 'M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2',
  gift: 'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5h4M12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5h-4',
  shield: 'M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5',
  clock: `${circle(12, 12, 9)}M12 7v5l3 2`,
  headset: 'M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z',
  store: 'M3 9l1.5-5h15L21 9M3 9h18v1.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V9M5 13v8h14v-8M10 21v-5h4v5',
  list: 'M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01',
  tag: `M3 12V3h9l9 9-9 9-9-9z${circle(7.5, 7.5, 1.5)}`,
  'check-circle': `${circle(12, 12, 9)}M8 12.5l3 3 5-6`,
  'x-circle': `${circle(12, 12, 9)}M9 9l6 6M15 9l-6 6`,
  calendar: `${rect(3, 5, 18, 16, 2)}M3 10h18M8 3v4M16 3v4`,
  instagram: `${rect(3, 3, 18, 18, 5)}${circle(12, 12, 4)}M17.5 6.5h.01`,
  x: 'M4 4h4.5l11.5 16h-4.5zM20 4l-6.8 7.6M4 20l6.8-7.6',
  'google-play': 'M5 3l14 9-14 9zM5 3l9.5 9.5M5 21l9.5-9.5',
  'external': 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  video: `${rect(2, 6, 14, 12, 2)}M16 10l6-3v10l-6-3`,
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  percent: `M19 5L5 19${circle(6.5, 6.5, 2.5)}${circle(17.5, 17.5, 2.5)}`
}

// Dolgu (fill) tabanlı ikonlar (logolar ve dolu yıldız)
const fillIcons: Record<string,string> = {
  'star-filled': 'M12 2.8l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.6l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8z',
  'heart-filled': 'M12 20.5s-8-5-8-10.7A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z',
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z',
  youtube: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z',
  apple: 'M16.4 12.7c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.7.9-.8 0-2-.9-3.2-.9-1.7 0-3.2 1-4.1 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.3-.9-2.3-3.8zM14.1 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z'
}

const isFill = computed(() => props.name in fillIcons)
const path = computed(() => fillIcons[props.name] || strokeIcons[props.name] || strokeIcons.info)
</script>

<template>
  <svg
    class="base-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="isFill ? 'currentColor' : 'none'"
    :stroke="isFill ? 'none' : 'currentColor'"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
    focusable="false"
  >
    <path :d="path" />
  </svg>
</template>

<style scoped>
.base-icon {
  flex-shrink: 0;
}
</style>
