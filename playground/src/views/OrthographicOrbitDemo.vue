<script setup lang="ts">
import ViewerDemo from '@/components/ViewerDemo.vue'
import { orthographicOrbit } from '@/configs'
</script>

<template>
  <ViewerDemo :config="orthographicOrbit" />
</template>
