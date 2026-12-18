<script setup lang="ts">
const props = withDefaults(defineProps<{ shipping?: number; paymentFee?: number; feeLabel?: string }>(), { shipping:0, paymentFee:0 })
const cart = useCartStore()
</script>
<template>
  <aside class="sheet flow summary">
    <h2>Sipariş Özeti</h2><div class="between"><span>Ürünler</span><BasePrice :value="cart.subtotal" /></div>
    <div v-if="cart.discount" class="between"><span>İndirim</span><span>− {{ money(cart.discount) }}</span></div>
    <div v-if="cart.giftWrap" class="between"><span>Hediye paketi</span><BasePrice :value="49" /></div>
    <div v-if="props.shipping" class="between"><span>Kargo</span><BasePrice :value="props.shipping" /></div>
    <div v-if="paymentFee" class="between"><span>{{ feeLabel }}</span><BasePrice :value="paymentFee" /></div>
    <div class="between total"><strong>Toplam</strong><BasePrice :value="cart.total + props.shipping + props.paymentFee" /></div>
    <slot />
  </aside>
</template>
<style scoped>.summary h2 { font-size:19px; }.total { border-top:1px solid var(--color-border); padding-top:11px; }</style>
