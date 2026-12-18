<script setup lang="ts">
const route = useRoute()
definePageMeta({key: route => route.path})
</script>
<template><CampaignListing :slug="String(route.params.slug)" /></template>
