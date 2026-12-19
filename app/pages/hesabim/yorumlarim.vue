<script setup lang="ts">
import { ref } from 'vue'
definePageMeta({layout:'account',middleware:'auth'})
usePageMeta('Yorumlarım', 'BursaStore eğitim hesabı.')
const store = useOrdersStore(), auth = useAuthStore(), ui = useUiStore()
const removing = ref(''), error = ref('')
async function remove(id: string) {
  if (removing.value) return
  removing.value = id
  error.value = ''
  const saved = await auth.removeReview(id)
  removing.value = ''
  if (saved) ui.notify('Yorum silindi.')
  else error.value = 'Yorum silinemedi. Tekrar deneyin.'
}
</script>
<template>
  <AccountFrame title="Yorumlarım">
    <StatePanel v-if="!store.reviews.length" title="Henüz değerlendirmeniz yok" />
    <p v-if="error" role="alert" class="field-error">{{ error }}</p>
    <article v-for="review in store.reviews" :key="review.id" class="sheet flow">
      <BaseRating :model-value="review.rating" /><p>{{ review.comment }}</p>
      <div class="row">
        <BaseButton :to="'/urun/' + review.slug" variant="secondary">Ürüne Git</BaseButton>
        <BaseButton variant="danger" :disabled="Boolean(removing)" :loading="removing === review.id" @click="remove(review.id)">Yorumu Sil</BaseButton>
      </div>
    </article>
  </AccountFrame>
</template>
