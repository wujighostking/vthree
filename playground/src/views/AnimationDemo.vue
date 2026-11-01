<script setup lang="ts">
import type { Options as ViewerOptions } from '@vthree/viewer'
import { reactive, ref, type ComponentPublicInstance, type Ref } from 'vue'

import { useAnimationDemo } from '@/composables/useAnimationDemo'

/** 演示使用的 GLB 模型地址（three.js 官方示例，含 morph target 动画 flamingo_flyA_） */
const MODEL_URL = 'https://threejs.org/examples/models/gltf/Flamingo.glb'

/** 并排展示的动画演示数量 */
const DEMO_COUNT = 2

/** 每个演示实例独享一份 Viewer 配置，避免多个实例共享同一个配置对象 */
function createOptions(): ViewerOptions {
  return {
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
}

const containers: Ref<HTMLElement | null>[] = Array.from({ length: DEMO_COUNT }, () =>
  ref<HTMLElement | null>(null),
)

/** 每个演示实例拥有独立的 Viewer、AnimationPlayer 与播放状态 */
const demos = containers.map((container) => reactive(useAnimationDemo(container, createOptions())))

function setContainer(index: number, element: Element | ComponentPublicInstance | null) {
  const target = containers[index]
  if (target) target.value = element instanceof HTMLElement ? element : null
}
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
    </header>

    <div class="animation-demo__grid">
      <article v-for="(demo, index) in demos" :key="index" class="animation-demo__panel">
        <p class="animation-demo__status">
          状态：<span class="animation-demo__value">{{ demo.status }}</span>
        </p>
        <div class="animation-demo__controls">
          <button
            v-for="name in demo.clipNames"
            :key="name"
            class="animation-demo__button"
            :class="{ 'animation-demo__button--active': demo.currentClip === name }"
            type="button"
            @click="demo.play(name)"
          >
            {{ name }}
          </button>
          <button class="animation-demo__button" type="button" @click="demo.pause">暂停</button>
          <button class="animation-demo__button" type="button" @click="demo.resume">恢复</button>
          <button class="animation-demo__button" type="button" @click="demo.stop">停止</button>
        </div>
        <div :ref="(element) => setContainer(index, element)" class="animation-demo__canvas" />
      </article>
    </div>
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

.animation-demo__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 600px));
  gap: 24px;
}

.animation-demo__panel {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.animation-demo__canvas {
  width: 100%;
  aspect-ratio: 1;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  overflow: hidden;
}
</style>
