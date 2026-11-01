<script setup lang="ts">
import type { Options as ViewerOptions } from '@vthree/viewer'
import { ref } from 'vue'

import { useViewer } from '@/composables/useViewer'

const container = ref<HTMLElement | null>(null)

const options: ViewerOptions = {
  sceneOptions: { background: { type: 'color', url: '#1b1b2f' } },
  cameraOptions: {
    type: 'perspective',
    fov: 60,
    aspect: 1,
    near: 0.1,
    far: 100,
    position: [3, 3, 3],
    target: [0, 0, 0],
  },
  controlsOptions: {
    type: 'arcball',
    enableAnimations: false,
    enableFocus: false,
    enableGrid: true,
    enablePan: true,
    enableRotate: true,
    enableZoom: true,
  },
}

useViewer(container, options)
</script>

<template>
  <section class="demo">
    <header class="demo__header">
      <h2 class="demo__title">透视相机 + 弧球控制器</h2>
      <p class="demo__desc">近大远小透视配合弧球式旋转，交互更自由。</p>
      <div class="demo__tags">
        <span class="demo__tag">camera · perspective</span>
        <span class="demo__tag">controls · arcball</span>
      </div>
    </header>

    <div ref="container" class="demo__canvas" />
  </section>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo__header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.demo__title {
  margin: 0;
  font-size: 22px;
}

.demo__desc {
  margin: 0;
  color: #8a8a9a;
}

.demo__tags {
  display: flex;
  gap: 8px;
}

.demo__tag {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: #e6e6f0;
  background: #33334d;
}

.demo__canvas {
  width: 100%;
  max-width: 600px;
  aspect-ratio: 1;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  overflow: hidden;
}
</style>
