<script setup lang="ts">
definePageMeta({layout:'account',middleware:'auth'})
usePageMeta('Yorumlarım', 'BursaStore eğitim hesabı.')
const store = useOrdersStore(), ui = useUiStore()
function remove(id: string) { store.reviews = store.reviews.filter(review => review.id !== id); ui.notify('Yorum silindi.') }
</script>
<template>
  <AccountFrame title="Yorumlarım">
    <StatePanel v-if="!store.reviews.length" title="Henüz değerlendirmeniz yok" />
    <article v-for="review in store.reviews" :key="review.id" class="sheet flow"><BaseRating :model-value="review.rating" /><p>{{ review.comment }}</p><div class="row"><BaseButton :to="'/urun/' + review.slug" variant="secondary">Ürüne Git</BaseButton><BaseButton variant="danger" @click="remove(review.id)">Yorumu Sil</BaseButton></div></article>
  </AccountFrame>
</template>
