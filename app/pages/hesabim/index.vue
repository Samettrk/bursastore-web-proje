<script setup lang="ts">
definePageMeta({layout:'account',middleware:'auth'})
usePageMeta('Hesabım', 'BursaStore eğitim hesabı.')
const auth = useAuthStore(), orders = useOrdersStore(), favorites = useFavoritesStore()
</script>
<template>
  <AccountFrame title="Hesabım">
    <div class="sheet flow"><h2>Merhaba {{ auth.profile?.firstName }}</h2><p>{{ auth.profile?.email }}</p><div class="row"><BaseButton to="/hesabim/siparislerim">{{ orders.orders.length }} Sipariş</BaseButton><BaseButton to="/hesabim/adreslerim" variant="secondary">{{ auth.addresses.length }} Adres</BaseButton><BaseButton to="/favorilerim" variant="secondary">{{ favorites.ids.length }} Favori</BaseButton></div></div>
  </AccountFrame>
</template>
