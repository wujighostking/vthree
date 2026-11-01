<script setup lang="ts">
import { ref } from 'vue'

import { useRaycasterDemo } from '@/composables/useRaycasterDemo'
import { raycasterDemo } from '@/configs'

const container = ref<HTMLElement | null>(null)

const { hoveredName } = useRaycasterDemo(container, raycasterDemo.options)
</script>

<template>
  <section class="raycaster-demo">
    <header class="raycaster-demo__header">
      <h2 class="raycaster-demo__title">{{ raycasterDemo.name }}</h2>
      <p class="raycaster-demo__desc">{{ raycasterDemo.description }}</p>
      <p class="raycaster-demo__status">
        当前悬停：<span class="raycaster-demo__hovered">{{ hoveredName || '—' }}</span>
      </p>
    </header>

    <div ref="container" class="raycaster-demo__canvas" />
  </section>
</template>

<style scoped>
.raycaster-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.raycaster-demo__header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.raycaster-demo__title {
  margin: 0;
  font-size: 22px;
}

.raycaster-demo__desc {
  margin: 0;
  color: #8a8a9a;
}

.raycaster-demo__status {
  margin: 8px 0 0;
  font-size: 14px;
  color: #b8b8cc;
}

.raycaster-demo__hovered {
  font-weight: 600;
  color: #ffd166;
}

.raycaster-demo__canvas {
  width: 100%;
  max-width: 600px;
  aspect-ratio: 1;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  overflow: hidden;
}
</style>
