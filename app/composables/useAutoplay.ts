import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
export function useAutoplay(callback: () => void, delay = 6500) {
  const paused = ref(false)
  let timer: ReturnType<typeof setInterval> | undefined
  function restart() {
    if (timer) clearInterval(timer)
    if (!paused.value && import.meta.client) timer = setInterval(callback, delay)
  }
  onMounted(() => { paused.value = matchMedia('(prefers-reduced-motion: reduce)').matches; restart() })
  watch(paused, restart)
  onBeforeUnmount(() => { if (timer) clearInterval(timer) })
  return { paused, restart }
}
