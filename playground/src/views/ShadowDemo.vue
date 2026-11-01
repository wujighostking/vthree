<script setup lang="ts">
import type { Options as ViewerOptions } from '@vthree/viewer'
import { ref } from 'vue'

import { useShadowDemo } from '@/composables/useShadowDemo'

const container = ref<HTMLElement | null>(null)

const options: ViewerOptions = {
  sceneOptions: { background: { type: 'color', url: '#1b1b2f' } },
  cameraOptions: {
    type: 'perspective',
    fov: 50,
    aspect: 1,
    near: 0.1,
    far: 100,
    position: [4, 5, 8],
    target: [0, 0.5, 0],
  },
  controlsOptions: {
    type: 'orbit',
    enableDamping: false,
    enablePan: true,
    enableZoom: true,
  },
}

useShadowDemo(container, options)
</script>

<template>
  <section class="shadow-demo">
    <header class="shadow-demo__header">
      <h2 class="shadow-demo__title">阴影</h2>
      <p class="shadow-demo__desc">平行光投射实时阴影，立方体与球体在平面上留下投影。</p>
      <div class="shadow-demo__tags">
        <span class="shadow-demo__tag">shadow · directional</span>
        <span class="shadow-demo__tag">caster × receiver</span>
      </div>
    </header>

    <div ref="container" class="shadow-demo__canvas" />
  </section>
</template>

<style scoped>
.shadow-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.shadow-demo__header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.shadow-demo__title {
  margin: 0;
  font-size: 22px;
}

.shadow-demo__desc {
  margin: 0;
  color: #8a8a9a;
}

.shadow-demo__tags {
  display: flex;
  gap: 8px;
}

.shadow-demo__tag {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: #e6e6f0;
  background: #33334d;
}

.shadow-demo__canvas {
  width: 100%;
  max-width: 600px;
  aspect-ratio: 1;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  overflow: hidden;
}
</style>
