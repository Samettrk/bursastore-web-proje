<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
const props = defineProps<{ title: string; drawer?: boolean }>()
const dialog = ref<HTMLDialogElement>()
const emit = defineEmits<{ close: [] }>()
onMounted(async () => { await nextTick(); dialog.value?.showModal() })
// close() odağı pencereyi açan düğmeye geri verir.
onBeforeUnmount(() => dialog.value?.close())
</script>
<template>
  <Teleport to="body">
    <dialog ref="dialog" class="shop-dialog" :class="{ drawer: props.drawer }" :aria-label="title" @cancel.prevent="emit('close')" @click.self="emit('close')">
      <section class="dialog-inner">
        <header class="dialog-heading"><h2>{{ title }}</h2><button class="circle-button" type="button" aria-label="Pencereyi kapat" @click="emit('close')"><BaseIcon name="close" /></button></header>
        <slot />
      </section>
    </dialog>
  </Teleport>
</template>
<style scoped>
.shop-dialog { width:min(94vw,620px); max-width:none; max-height:91dvh; border:1px solid var(--color-border); border-radius:20px; padding:0; color:var(--color-text); background:white }
.shop-dialog::backdrop { background:rgba(12,34,22,.55) }
.shop-dialog.drawer { margin:0 0 0 auto; height:100dvh; max-height:none; width:min(100vw,430px); border-radius:0 }
.dialog-inner { padding:20px; display:grid; gap:16px; }
.dialog-heading { display:flex; justify-content:space-between; gap:10px; align-items:center; }
</style>
