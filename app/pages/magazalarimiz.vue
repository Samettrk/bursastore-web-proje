<script setup lang="ts">
import { locations } from '~/data/locations'
usePageMeta('Mağazalarımız','Bursa’daki örnek mağaza ve teslim noktaları.')
</script>
<template><div class="container container--narrow page-shell flow"><BreadcrumbTrail :items="[{label:'Mağazalarımız'}]" /><h1>Mağazalarımız</h1><article v-for="location in locations" :key="location.id" class="sheet location"><div class="map"><BaseIcon name="map-pin" :size="44" /></div><div class="flow"><h2>{{ location.name }}</h2><p>{{ location.address }}</p><p>{{ location.phone }} · {{ location.email }}</p><p>{{ location.hours }}</p><p>{{ location.note }}</p></div></article></div></template>
<style scoped>.location { display:grid; grid-template-columns:minmax(85px,200px) 1fr; gap:20px; }.map { display:grid; place-items:center; min-height:100%; padding:12px; background:repeating-linear-gradient(35deg,#eff5ec 0 12px,#e7f0e4 13px 24px); color:#13723d; border-radius:14px; }@media(max-width:500px){.location { grid-template-columns:1fr; }}</style>
