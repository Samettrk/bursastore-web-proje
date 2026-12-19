<script setup lang="ts">
import { computed, ref } from 'vue'
definePageMeta({layout:'account',middleware:'auth'})
usePageMeta('Sipariş Detayı', 'BursaStore eğitim hesabı.')
const route = useRoute(), orders = useOrdersStore(), ui = useUiStore()
const order = computed(() => orders.get(String(route.params.id)))
const dialog = ref<'cancel'|'return'|null>(null), note = ref(''), error = ref('')
function submit() {
  if (!order.value) return
  const ok = dialog.value === 'cancel' ? orders.cancel(order.value.id) : orders.returnOrder(order.value.id,note.value)
  if (!ok) { error.value = 'İşlem tamamlanamadı. İade açıklaması en az 5 karakter olmalı.'; return }
  ui.notify(dialog.value === 'cancel' ? 'Sipariş iptal edildi.' : 'İade talebi kaydedildi.')
  dialog.value = null
}
</script>
<template>
  <AccountFrame title="Sipariş Detayı">
    <StatePanel v-if="!order" title="Sipariş bulunamadı"><BaseButton to="/hesabim/siparislerim">Siparişlerim</BaseButton></StatePanel>
    <template v-else>
      <article class="sheet flow">
        <div class="between"><h2>{{ order.id }}</h2><BaseBadge>{{ order.status }}</BaseBadge></div>
        <p>{{ dateLabel(order.createdAt) }} · {{ order.shipping.name }} · {{ money(order.total) }}</p>
        <p>Ödeme yöntemi · {{ order.method === 'cash' ? 'Kapıda ödeme' : order.method === 'transfer' ? 'Havale / EFT' : 'Demo kart' }}</p>
        <OrderStatusTrail :status="order.status" />
        <p v-if="order.note">Sipariş Notu · {{ order.note }}</p>
        <p v-if="order.returnReason">İade açıklaması · {{ order.returnReason }}</p>
        <p v-if="order.paymentFee">{{ order.method === 'cash' ? 'Kapıda Ödeme Hizmet Bedeli' : 'Taksit Vade Farkı' }} · {{ money(order.paymentFee) }}</p>
        <p v-if="order.installments && order.installments > 1">Taksit · {{ order.installments }}</p>
        <ul>
          <li v-for="line in order.lines" :key="line.key">
            <BaseLink :to="'/urun/' + line.product.slug">{{ line.product.name }}</BaseLink> × {{ line.quantity }}
            <span v-if="line.size"> · {{ line.size }}</span>
            <span v-if="line.personalization"> · Baskı {{ line.personalization.name }} {{ line.personalization.number }}</span>
          </li>
        </ul>
        <div class="row"><BaseButton v-if="order.status === 'Hazırlanıyor'" variant="danger" @click="dialog = 'cancel'; error = ''">Siparişi İptal Et</BaseButton><BaseButton v-if="order.status === 'Teslim edildi' && order.lines.some(line => !line.personalization)" variant="secondary" @click="dialog = 'return'; error = ''">İade Talebi Oluştur</BaseButton></div>
      </article>
      <section class="flow"><h2>Teslimat Adresi</h2><AddressCard :address="order.address" /></section>
      <section v-if="order.billingAddress" class="flow"><h2>Fatura Adresi</h2><AddressCard :address="order.billingAddress" /></section>
    </template>
    <ShopDialog v-if="dialog" :title="dialog === 'cancel' ? 'İptali Onayla' : 'İade Talebi'" @close="dialog = null">
      <form class="form-stack" @submit.prevent="submit">
        <FormField v-if="dialog === 'return'" id="return-note" label="İade açıklaması" :error="error"><BaseTextarea id="return-note" v-model="note" :maxlength="300" /></FormField>
        <p v-else>Siparişi iptal etmek istiyor musunuz?</p><BaseButton type="submit">Onayla</BaseButton>
      </form>
    </ShopDialog>
  </AccountFrame>
</template>
