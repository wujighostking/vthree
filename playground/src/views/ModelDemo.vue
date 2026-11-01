<script setup lang="ts">
import type { Options as ViewerOptions } from '@vthree/viewer'
import { ref } from 'vue'

import { useModelDemo } from '@/composables/useModelDemo'

const container = ref<HTMLElement | null>(null)

const options: ViewerOptions = {
  sceneOptions: { background: { type: 'color', url: '#1b1b2f' } },
  cameraOptions: {
    type: 'perspective',
    fov: 50,
    aspect: 1,
    near: 0.1,
    far: 100,
    position: [0, 2, 6],
    target: [0, 1, 0],
  },
  controlsOptions: {
    type: 'orbit',
    enableDamping: false,
    enablePan: true,
    enableZoom: true,
  },
  lights: [
    { type: 'ambient', intensity: 0.8 },
    { type: 'directional', position: [5, 10, 5], target: [0, 0, 0] },
  ],
}

const { status, progress } = useModelDemo(container, options)
</script>

<template>
  <section class="model-demo">
    <header class="model-demo__header">
      <h2 class="model-demo__title">模型加载</h2>
      <p class="model-demo__desc">通过 type 区分模型类型，使用 LoadingManager 统一管理加载进度。</p>
      <div class="model-demo__tags">
        <span class="model-demo__tag">model · glb</span>
        <span class="model-demo__tag">loading-manager</span>
      </div>
      <p class="model-demo__status">
        状态：<span class="model-demo__value">{{ status }}</span>
        <span class="model-demo__value">（{{ progress }}）</span>
      </p>
    </header>

    <div ref="container" class="model-demo__canvas" />
  </section>
</template>

<style scoped>
.model-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.model-demo__header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.model-demo__title {
  margin: 0;
  font-size: 22px;
}

.model-demo__desc {
  margin: 0;
  color: #8a8a9a;
}

.model-demo__tags {
  display: flex;
  gap: 8px;
}

.model-demo__tag {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: #e6e6f0;
  background: #33334d;
}

.model-demo__status {
  margin: 8px 0 0;
  font-size: 14px;
  color: #b8b8cc;
}

.model-demo__value {
  font-weight: 600;
  color: #ffd166;
}

.model-demo__canvas {
  width: 100%;
  max-width: 600px;
  aspect-ratio: 1;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  overflow: hidden;
}
</style>
