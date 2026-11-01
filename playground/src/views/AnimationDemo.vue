<script setup lang="ts">
import type { Options as ViewerOptions } from '@vthree/viewer'
import { ref } from 'vue'

import { useAnimationDemo } from '@/composables/useAnimationDemo'

/** 演示使用的 GLB 模型地址（three.js 官方示例，含 morph target 动画 flamingo_flyA_） */
const MODEL_URL = 'https://threejs.org/examples/models/gltf/Flamingo.glb'

const container = ref<HTMLElement | null>(null)

const options: ViewerOptions = {
  sceneOptions: { background: { type: 'color', url: '#1b1b2f' } },
  cameraOptions: {
    type: 'perspective',
    fov: 50,
    near: 0.1,
    far: 2000,
    // Flamingo 模型包围盒约 400 单位高，相机需拉远才能完整看到翅膀动画
    position: [0, 0, 450],
    target: [0, -30, 10],
  },
  controlsOptions: {
    type: 'orbit',
    enableDamping: false,
  },
  lights: [
    { type: 'ambient', intensity: 0.8 },
    { type: 'directional', intensity: 2, position: [5, 10, 5], target: [0, 0, 0] },
  ],
  models: [{ type: 'glb', url: MODEL_URL }],
}

const { status, clipNames, currentClip, play, pause, resume, stop } = useAnimationDemo(
  container,
  options,
)
</script>

<template>
  <section class="animation-demo">
    <header class="animation-demo__header">
      <h2 class="animation-demo__title">动画</h2>
      <p class="animation-demo__desc">
        通过 vthree 的 Viewer 声明式加载 GLB 模型，使用 AnimationPlayer 播放 morph target 动画。
      </p>
      <div class="animation-demo__tags">
        <span class="animation-demo__tag">viewer · model · glb</span>
        <span class="animation-demo__tag">animation-player · morph-target</span>
      </div>
      <p class="animation-demo__status">
        状态：<span class="animation-demo__value">{{ status }}</span>
      </p>
      <div class="animation-demo__controls">
        <button
          v-for="name in clipNames"
          :key="name"
          class="animation-demo__button"
          :class="{ 'animation-demo__button--active': currentClip === name }"
          type="button"
          @click="play(name)"
        >
          {{ name }}
        </button>
        <button class="animation-demo__button" type="button" @click="pause">暂停</button>
        <button class="animation-demo__button" type="button" @click="resume">恢复</button>
        <button class="animation-demo__button" type="button" @click="stop">停止</button>
      </div>
    </header>

    <div ref="container" class="animation-demo__canvas" />
  </section>
</template>

<style scoped>
.animation-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.animation-demo__header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.animation-demo__title {
  margin: 0;
  font-size: 22px;
}

.animation-demo__desc {
  margin: 0;
  color: #8a8a9a;
}

.animation-demo__tags {
  display: flex;
  gap: 8px;
}

.animation-demo__tag {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: #e6e6f0;
  background: #33334d;
}

.animation-demo__status {
  margin: 8px 0 0;
  font-size: 14px;
  color: #b8b8cc;
}

.animation-demo__value {
  font-weight: 600;
  color: #ffd166;
}

.animation-demo__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.animation-demo__button {
  padding: 6px 14px;
  border: 1px solid #3a3a55;
  border-radius: 6px;
  font-size: 13px;
  color: #e6e6f0;
  background: #23232f;
  cursor: pointer;
  transition:
    color 0.2s,
    background-color 0.2s;
}

.animation-demo__button:hover {
  background: #33334d;
}

.animation-demo__button--active {
  color: #1b1b2f;
  background: #4ecdc4;
}

.animation-demo__canvas {
  width: 100%;
  max-width: 600px;
  aspect-ratio: 1;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  overflow: hidden;
}
</style>
