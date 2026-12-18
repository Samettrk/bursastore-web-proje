<script setup lang="ts">
import { ref } from 'vue'
const cart = useCartStore()
const ui = useUiStore()
definePageMeta({layout:'checkout'})
usePageMeta('Sepetim','Sepetinizdeki ürünleri düzenleyin ve örnek siparişe geçin.')
const code = ref(''), invalid = ref(false), clear = ref(false)
function apply() { invalid.value = !cart.applyCoupon(code.value); if (!invalid.value) ui.notify('Hediye çeki uygulandı.') }
</script>
<template>
  <div class="flow">
    <CheckoutSteps :step="0" /><h1>Sepetim</h1>
    <StatePanel v-if="!cart.ready" title="Sepet yükleniyor" loading />
    <StatePanel v-else-if="!cart.count" title="Sepetiniz boş"><BaseButton to="/">Alışverişe Dön</BaseButton></StatePanel>
    <div v-else class="split">
      <section class="sheet flow">
        <CartLine v-for="line in cart.lines" :key="line.key" :line="line" @quantity="cart.update(line.key,$event)" @remove="cart.remove(line.key)" />
        <BaseCheckbox v-model="cart.giftWrap">Hediye paketi ekle (+49 TL)</BaseCheckbox>
        <details><summary>Hediye Çeki Kullan</summary><form class="row" @submit.prevent="apply"><BaseInput v-model="code" aria-label="Hediye çeki kodu" placeholder="Örnek kod BURSA10" /><BaseButton type="submit" variant="secondary">Uygula</BaseButton><p v-if="invalid" class="field-error" role="alert">Kod geçerli değil.</p></form></details>
        <div class="between"><BaseLink to="/">Alışverişe Devam Et</BaseLink><BaseButton variant="danger" @click="clear = true">Sepeti Temizle</BaseButton></div>
      </section>
      <BasketSummary><p v-if="cart.subtotal - cart.discount >= 3500">Ücretsiz kargo kazandınız.</p><p v-else>Ücretsiz kargoya {{ money(3500 - cart.subtotal + cart.discount) }} kaldı.</p><BaseButton to="/siparis/teslimat"><template #trailing><BaseIcon name="arrow-right" :size="20" /></template>Siparişi Tamamla</BaseButton></BasketSummary>
    </div>
  </div>
  <ShopDialog v-if="clear" title="Sepeti Temizle" @close="clear = false"><p>Sepetteki tüm ürünler çıkarılsın mı?</p><BaseButton variant="danger" @click="cart.clear(); clear = false">Sepeti Boşalt</BaseButton></ShopDialog>
</template>
