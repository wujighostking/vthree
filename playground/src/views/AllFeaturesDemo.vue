<script setup lang="ts">
import type { Options as ViewerOptions } from '@vthree/viewer'
import { ref } from 'vue'

import { useAllFeaturesDemo } from '@/composables/useAllFeaturesDemo'

const container = ref<HTMLElement | null>(null)

const options: ViewerOptions = {
  sceneOptions: { background: { type: 'color', url: '#1b1b2f' } },
  cameraOptions: {
    type: 'perspective',
    fov: 50,
    aspect: 1,
    near: 0.1,
    far: 100,
    position: [6, 7, 9],
    target: [0, 0.5, 0],
  },
  controlsOptions: {
    type: 'orbit',
    enableDamping: false,
    enablePan: true,
    enableZoom: true,
  },
  raycaster: true,
}

const { hoveredName } = useAllFeaturesDemo(container, options)
</script>

<template>
  <section class="all-features-demo">
    <header class="all-features-demo__header">
      <h2 class="all-features-demo__title">全功能演示</h2>
      <p class="all-features-demo__desc">
        透视相机 + 轨道控制器 + 阴影 + 射线拾取，覆盖常用子包能力。
      </p>
      <div class="all-features-demo__tags">
        <span class="all-features-demo__tag">camera · perspective</span>
        <span class="all-features-demo__tag">controls · orbit</span>
        <span class="all-features-demo__tag">lighting · directional</span>
        <span class="all-features-demo__tag">shadow</span>
        <span class="all-features-demo__tag">raycaster</span>
      </div>
      <p class="all-features-demo__status">
        当前悬停：<span class="all-features-demo__hovered">{{ hoveredName || '—' }}</span>
      </p>
    </header>

    <div ref="container" class="all-features-demo__canvas" />
  </section>
</template>

<style scoped>
.all-features-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.all-features-demo__header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.all-features-demo__title {
  margin: 0;
  font-size: 22px;
}

.all-features-demo__desc {
  margin: 0;
  color: #8a8a9a;
}

.all-features-demo__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.all-features-demo__tag {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: #e6e6f0;
  background: #33334d;
}

.all-features-demo__status {
  margin: 8px 0 0;
  font-size: 14px;
  color: #b8b8cc;
}

.all-features-demo__hovered {
  font-weight: 600;
  color: #ffd166;
}

.all-features-demo__canvas {
  width: 100%;
  max-width: 600px;
  aspect-ratio: 1;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  overflow: hidden;
}
</style>
