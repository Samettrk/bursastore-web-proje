<script setup lang="ts">
definePageMeta({layout:'auth',middleware:'guest'})
usePageMeta('Şifremi Unuttum','Demo hesap şifrenizi sıfırlamak için bir bağlantı isteyin.')
</script>
<template><section class="sheet flow"><h1>Şifremi Unuttum</h1><AccountForm mode="reset" /></section></template>
