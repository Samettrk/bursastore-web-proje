<script setup lang="ts">
import type { CartItem } from '~/types/customer'
defineProps<{ line: CartItem; limit?: number }>()
const emit = defineEmits<{ remove: []; quantity: [value: number] }>()
</script>
<template>
  <article class="basket-line">
    <NuxtLink :to="'/urun/' + line.product.slug"><BaseImage :src="line.product.images[0] || '/images/placeholder.svg'" :alt="line.product.name" fit="contain" /></NuxtLink>
    <div class="line-copy">
      <NuxtLink :to="'/urun/' + line.product.slug"><strong>{{ line.product.name }}</strong></NuxtLink>
      <p v-if="line.size">Beden {{ line.size }}</p>
      <p v-if="line.product.color">Renk · {{ line.product.color }}</p>
      <p v-if="line.personalization">Baskı {{ line.personalization.name }} {{ line.personalization.number }}</p>
      <BasePrice :value="(line.product.price + (line.personalization ? 249 : 0)) * line.quantity" />
      <div class="actions">
        <QuantityStepper :value="line.quantity" :max="limit ?? line.max" editable @change="emit('quantity', $event)" />
        <button class="circle-button" aria-label="Ürünü sepetten çıkar" type="button" @click="emit('remove')"><BaseIcon name="trash" :size="17" /></button>
      </div>
    </div>
  </article>
</template>
<style scoped>
.basket-line { display:grid; grid-template-columns:minmax(72px,100px) minmax(0,1fr); gap:14px; border-bottom:1px solid var(--color-border); padding:14px 0; }
.line-copy { display:grid; justify-items:start; gap:4px; }
.actions { display:flex; gap:6px; align-items:center; }
</style>
