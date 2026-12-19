<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
definePageMeta({layout:'account',middleware:'auth',key: route => route.path})
const route = useRoute(), orders = useOrdersStore(), auth = useAuthStore()
const titles = new Map([
  ['destek-taleplerim','Destek Taleplerim'], ['hediye-ceklerim','Hediye Çeklerim'],
  ['para-puanlarim','Para Puanlarım'], ['iade-taleplerim','İade Taleplerim']
])
const section = String(route.params.section)
const title = titles.get(section)
if (!title) throw createError({statusCode:404, message:'Hesap sayfası bulunamadı.', fatal:true})
usePageMeta(title,'BursaStore eğitim hesabı.')

const returns = computed(() => orders.orders.filter(order => order.status === 'İade talebi'))
const categories = ['Sipariş','Teslimat','Üyelik','Diğer'].map(value => ({value,label:value}))
const editor = ref(false), saving = ref(false), failure = ref('')
const form = reactive({ category:'Sipariş', subject:'', message:'' })
const { errors, validate } = useFormValidation(form)
async function submit() {
  if (saving.value || !validate({
    category: () => categories.some(item => item.value === form.category) ? '' : 'Kategori seçin.',
    subject: () => form.subject.trim().length >= 3 ? '' : 'Konu en az 3 karakter olmalı.',
    message: () => form.message.trim().length >= 10 ? '' : 'Açıklama en az 10 karakter olmalı.'
  })) return
  saving.value = true
  failure.value = ''
  const saved = await auth.createSupportTicket({category:form.category,subject:form.subject.trim(),message:form.message.trim()})
  saving.value = false
  if (!saved) { failure.value = 'Destek talebi kaydedilemedi. Tekrar deneyin.'; return }
  Object.assign(form,{category:'Sipariş',subject:'',message:''})
  editor.value = false
}
</script>
<template>
  <AccountFrame :title="title">
    <template v-if="section === 'destek-taleplerim'">
      <div><BaseButton @click="editor = true">Yeni Talep Oluştur</BaseButton></div>
      <StatePanel v-if="!auth.supportTickets.length" title="Destek talebiniz yok" />
      <article v-for="ticket in auth.supportTickets" :key="ticket.id" class="sheet flow">
        <div class="between"><h2>{{ ticket.subject }}</h2><BaseBadge>Demo kayıt</BaseBadge></div>
        <p>{{ dateLabel(ticket.createdAt) }} · {{ ticket.category }}</p>
        <p>{{ ticket.message }}</p>
      </article>
      <ShopDialog v-if="editor" title="Yeni Destek Talebi" @close="!saving && (editor = false)">
        <form class="form-stack" novalidate @submit.prevent="submit">
          <p>Talep demo hesabınıza kaydedilir.</p>
          <FormField id="ticket-category" label="Kategori" :error="errors.category"><BaseSelect id="ticket-category" v-model="form.category" :options="categories" /></FormField>
          <FormField id="ticket-subject" label="Konu" :error="errors.subject"><BaseInput id="ticket-subject" v-model="form.subject" :maxlength="100" /></FormField>
          <FormField id="ticket-message" label="Açıklama" :error="errors.message"><BaseTextarea id="ticket-message" v-model="form.message" :maxlength="1000" /></FormField>
          <p v-if="failure" role="alert" class="field-error">{{ failure }}</p>
          <BaseButton type="submit" :loading="saving">Talebi Kaydet</BaseButton>
        </form>
      </ShopDialog>
    </template>
    <template v-else-if="section === 'hediye-ceklerim'">
      <article v-for="offer in demoGiftCodes" :key="offer.code" class="sheet flow">
        <div class="between"><h2>{{ offer.title }}</h2><BaseBadge>{{ offer.code }}</BaseBadge></div>
        <p v-if="offer.minimum">{{ money(offer.minimum) }} ve üzeri ürün tutarında geçerli.</p>
      </article>
      <BaseLink to="/sepet">Sepetime Git</BaseLink>
    </template>
    <StatePanel v-else-if="section === 'para-puanlarim'" title="Puan bakiyeniz 0" message="Puan hareketiniz bulunmuyor." />
    <template v-else>
      <StatePanel v-if="!returns.length" title="İade talebiniz yok"><BaseButton to="/hesabim/siparislerim">Siparişlerim</BaseButton></StatePanel>
      <OrderListItem v-for="order in returns" :key="order.id" :order="order" />
    </template>
  </AccountFrame>
</template>
