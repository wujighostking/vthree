<script setup lang="ts">
import ViewerDemo from '@/components/ViewerDemo.vue'
import { perspectiveOrbit } from '@/configs'
</script>

<template>
  <ViewerDemo :config="perspectiveOrbit" />
</template>
