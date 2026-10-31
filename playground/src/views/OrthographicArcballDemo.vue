<script setup lang="ts">
import ViewerDemo from '@/components/ViewerDemo.vue'
import { orthographicArcball } from '@/configs'
</script>

<template>
  <ViewerDemo :config="orthographicArcball" />
</template>
