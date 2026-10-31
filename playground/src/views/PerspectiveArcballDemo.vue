<script setup lang="ts">
import ViewerDemo from '@/components/ViewerDemo.vue'
import { perspectiveArcball } from '@/configs'
</script>

<template>
  <ViewerDemo :config="perspectiveArcball" />
</template>
