<script setup lang="ts">
// BasePrice (Atom): Fiyatı Türk Lirası formatında gösterir (₺2.599,00).
// İndirim varsa eski fiyat üstü çizili, indirim yüzdesi rozet olarak gösterilir.
import { computed } from 'vue'

const formatPrice = (value: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value)

const props = defineProps({
  value: { type: Number, required: true },
  oldValue: { type: Number, default: null },
  size: { type: String, default: 'md' }, // sm | md | lg
  showDiscount: { type: Boolean, default: true }
})

// computed: indirim oranı sadece eski fiyat varsa hesaplanır
const discountRate = computed(() => {
  if (!props.oldValue || props.oldValue <= props.value) return 0
  return Math.round(((props.oldValue - props.value) / props.oldValue) * 100)
})
</script>

<template>
  <div class="price" :class="`price--${size}`">
    <span v-if="discountRate && showDiscount" class="price__rate">%{{ discountRate }}</span>
    <span class="price__wrap">
      <del v-if="discountRate" class="price__old">
        <span class="sr-only">Eski fiyat:</span>{{ formatPrice(oldValue) }}
      </del>
      <span class="price__current" :class="{ 'price__current--discount': discountRate }">
        <span v-if="discountRate" class="sr-only">İndirimli fiyat:</span>{{ formatPrice(value) }}
      </span>
    </span>
  </div>
</template>

<style scoped>
.price {
  display: flex;
  align-items: center;
  gap: 10px;
}
.price__wrap {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.price__current {
  font-weight: 600;
  color: var(--color-text);
  white-space: nowrap;
}
.price__current--discount {
  color: var(--color-danger);
}
.price__old {
  color: var(--color-muted);
  font-size: 0.8em;
  white-space: nowrap;
}
.price__rate {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  height: 38px;
  padding: 0 8px;
  border-radius: 10px;
  background: var(--color-danger);
  color: #fff;
  font-weight: 700;
  font-size: 14px;
}
.price--sm .price__current { font-size: 15px; }
.price--md .price__current { font-size: 18px; }
.price--lg .price__current { font-size: 24px; font-weight: 500; }
.price--sm .price__rate { height: 30px; min-width: 38px; font-size: 12px; }
</style>
