<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Review } from '~/types/catalog'
import type { CustomerReview } from '~/types/customer'
const props = defineProps<{ slug: string; reviews: Review[] }>()
const orders = useOrdersStore(), auth = useAuthStore(), ui = useUiStore()
const rating = ref(5), comment = ref(''), error = ref('')
const saving = ref(false)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const personal = computed(() => orders.reviews.filter(item => item.slug === props.slug))
async function send() {
  if (saving.value) return
  if (!auth.profile) { ui.show('login'); return }
  if (comment.value.trim().length < 10) { error.value = 'En az 10 karakter yazın.'; return }
  const review: Omit<CustomerReview,'id'|'date'> = { slug:props.slug,name:auth.profile.firstName + ' ' + auth.profile.lastName.slice(0,1) + '.',rating:rating.value,comment:comment.value.trim() }
  error.value = ''
  saving.value = true
  const saved = await auth.addReview(review)
  saving.value = false
  if (!saved) { error.value = 'Yorum kaydedilemedi. Tekrar deneyin.'; return }
  comment.value = ''
  ui.notify('Değerlendirmeniz kaydedildi.')
}
</script>
<template>
  <section id="yorumlar" class="flow">
    <h2>Ürün Yorumları</h2>
    <p v-if="!reviews.length && !personal.length">Bu ürün için henüz değerlendirme yok.</p>
    <article v-for="item in reviews" :key="item.date + item.author + item.comment" class="sheet flow">
      <div class="between"><strong>{{ item.author }}</strong><BaseRating :model-value="item.rating" /></div><p>{{ item.comment }}</p><time>{{ dateLabel(item.date) }}</time>
    </article>
    <article v-for="item in personal" :key="item.id" class="sheet flow">
      <div class="between"><strong>{{ item.name }}</strong><BaseRating :model-value="item.rating" /></div><p>{{ item.comment }}</p><time>{{ dateLabel(item.date) }}</time>
    </article>
    <form class="sheet form-stack" @submit.prevent="send">
      <h3>Değerlendirme yazın</h3>
      <fieldset class="form-stack" :disabled="!mounted || saving">
        <BaseRating v-model="rating" interactive />
        <BaseLabel for="review-comment">Yorumunuz</BaseLabel><BaseTextarea id="review-comment" v-model="comment" :maxlength="400" />
      </fieldset>
      <p v-if="error" class="field-error" role="alert">{{ error }}</p>
      <BaseButton type="submit" :disabled="!mounted || !auth.ready" :loading="saving">{{ auth.profile ? 'Yorumu Kaydet' : 'Giriş Yap ve Yorumla' }}</BaseButton>
    </form>
  </section>
</template>
<style scoped>
fieldset { border:0; margin:0; padding:0; min-width:0; }
</style>
