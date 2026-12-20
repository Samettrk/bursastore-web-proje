<script setup lang="ts">
import { ref } from 'vue'
const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
definePageMeta({layout:'checkout',checkoutStep:0})
usePageMeta('Sepetim','Sepetinizdeki ürünleri düzenleyin ve örnek siparişe geçin.')
const code = ref(''), invalid = ref(false), clear = ref(false)
const couponOpen = ref(false)
function openCoupon() { code.value = cart.coupon; invalid.value = false; couponOpen.value = true }
function apply() {
  invalid.value = !cart.applyCoupon(code.value)
  if (invalid.value) return
  couponOpen.value = false
  ui.notify('Hediye çeki uygulandı.')
}
</script>
<template>
  <div class="flow">
    <h1>Sepetim<span v-if="cart.count"> ({{ cart.count }})</span></h1>
    <StatePanel v-if="auth.restoreError" :title="auth.restoreError" error />
    <StatePanel v-if="!cart.ready" title="Sepet yükleniyor" loading />
    <StatePanel v-else-if="!cart.count && !auth.restoreError" title="Sepetiniz boş"><BaseButton to="/">Alışverişe Dön</BaseButton></StatePanel>
    <div v-else-if="cart.count" class="split">
      <section class="sheet flow">
        <p class="shipping-note" role="status"><BaseIcon name="truck" :size="21" />
          <span>Türkiye içi · <template v-if="cart.shippingRemaining">Ücretsiz kargoya {{ money(cart.shippingRemaining) }} kaldı.</template><template v-else>Ücretsiz kargo kazandınız.</template></span>
        </p>
        <CartLine v-for="line in cart.lines" :key="line.key" :line="line" @remove="cart.remove(line.key)">
        <template #quantity><QuantityStepper :value="line.quantity" :max="cart.quantityLimit(line)" editable @change="cart.update(line.key,$event)" /></template>
      </CartLine>
        <BaseCheckbox v-model="cart.giftWrap">Hediye paketi ekle (+49 TL)</BaseCheckbox>
        <div class="row"><BaseButton variant="secondary" @click="openCoupon">Hediye Çeki Kullan</BaseButton><BaseButton v-if="cart.coupon" variant="secondary" @click="cart.coupon = ''">Hediye Çekini Kaldır</BaseButton></div>
        <div class="between"><BaseLink to="/">Alışverişe Devam Et</BaseLink><BaseButton variant="danger" @click="clear = true">Sepeti Temizle</BaseButton></div>
      </section>
      <BasketSummary><BaseButton class="desktop-cart-next" to="/siparis/teslimat"><template #trailing><BaseIcon name="arrow-right" :size="20" /></template>Siparişi Tamamla</BaseButton></BasketSummary>
      <div class="mobile-cart-actions">
        <div aria-live="polite"><span>Toplam</span><BasePrice :value="cart.total" /></div>
        <BaseButton to="/siparis/teslimat">Siparişi Tamamla</BaseButton>
      </div>
    </div>
    <ShopDialog v-if="clear" title="Sepeti Temizle" @close="clear = false"><p>Sepetteki tüm ürünler çıkarılsın mı?</p><BaseButton variant="danger" @click="cart.clear(); clear = false">Sepeti Boşalt</BaseButton></ShopDialog>
    <ShopDialog v-if="couponOpen" title="Hediye Çeki Kullan" @close="couponOpen = false">
      <form class="form-stack" @submit.prevent="apply">
        <FormField id="gift-code" label="Hediye çeki kodu" :error="invalid ? 'Kod geçerli değil.' : ''">
          <template #default="{ errorId }"><BaseInput id="gift-code" v-model="code" placeholder="Örnek kod BURSA10" :invalid="invalid" :describedby="errorId" /></template>
        </FormField>
        <BaseButton type="submit">Uygula</BaseButton>
      </form>
    </ShopDialog>
  </div>
</template>
<style scoped>
.shipping-note { display:flex; align-items:center; gap:10px; padding:12px 16px; border-radius:var(--radius-sm); background:#edf5ee; color:var(--color-primary); }
.mobile-cart-actions { display:none; }
@media(max-width:700px) {
  .desktop-cart-next { display:none; }
  .mobile-cart-actions { position:fixed; z-index:32; inset:auto 0 0; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding:10px 16px max(10px,env(safe-area-inset-bottom)); background:white; border-top:1px solid var(--color-border); box-shadow:var(--shadow-sm); }
  .mobile-cart-actions > div { display:grid; }
  .mobile-cart-actions > div > span:first-child { font-size:12px; color:var(--color-muted); }
}
</style>
