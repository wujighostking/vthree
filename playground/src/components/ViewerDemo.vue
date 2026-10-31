<script setup lang="ts">
import { ref } from 'vue'

import { useViewer } from '@/composables/useViewer'
import type { ViewerDemoConfig } from '@/configs'

const props = defineProps<{
  config: ViewerDemoConfig
}>()

const container = ref<HTMLElement | null>(null)

useViewer(container, props.config.options)
</script>

<template>
  <section class="viewer-demo">
    <header class="viewer-demo__header">
      <h2 class="viewer-demo__title">{{ config.name }}</h2>
      <p class="viewer-demo__desc">{{ config.description }}</p>
      <div class="viewer-demo__tags">
        <span class="viewer-demo__tag">camera · {{ config.cameraKind }}</span>
        <span class="viewer-demo__tag">controls · {{ config.controlsKind }}</span>
      </div>
    </header>

    <div ref="container" class="viewer-demo__canvas" />
  </section>
</template>

<style scoped>
.viewer-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.viewer-demo__header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.viewer-demo__title {
  margin: 0;
  font-size: 22px;
}

.viewer-demo__desc {
  margin: 0;
  color: #8a8a9a;
}

.viewer-demo__tags {
  display: flex;
  gap: 8px;
}

.viewer-demo__tag {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: #e6e6f0;
  background: #33334d;
}

.viewer-demo__canvas {
  width: 100%;
  max-width: 600px;
  aspect-ratio: 1;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  overflow: hidden;
}
</style>
