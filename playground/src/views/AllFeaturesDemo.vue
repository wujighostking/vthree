<script setup lang="ts">
import type { Options as ViewerOptions } from '@vthree/viewer'
import { ref } from 'vue'

import { useAllFeaturesDemo } from '@/composables/useAllFeaturesDemo'

const container = ref<HTMLElement | null>(null)

// 全参数配置：演示 Viewer 支持的全部配置项
// 注：`target` 与 `onPick` 由 useAllFeaturesDemo 内部注入，`size` 由 createViewer 按容器尺寸注入
//     Viewer 不自动播放模型动画，动画由 useAllFeaturesDemo 在模型加载完成后绑定 AnimationPlayer
const options: ViewerOptions = {
  // 场景配置
  sceneOptions: {
    background: { type: 'color', url: '#1b1b2f' }, // 背景：color / texture / video
    backgroundBlurriness: 0, // 背景模糊度
    backgroundIntensity: 1, // 背景强度
  },

  // 相机配置（type 缺省为 'perspective'）
  cameraOptions: {
    type: 'perspective', // 'perspective' | 'orthographic'
    fov: 50, // 视场角
    aspect: 1, // 宽高比
    near: 0.1, // 近裁剪面
    far: 1000, // 远裁剪面
    position: [60, 70, 90], // 相机位置
    target: [0, 0.5, 0], // 注视目标
  },

  // 渲染器配置
  webGLRendererOptions: {
    pixelRatio: window.devicePixelRatio, // 像素比（上限 2）
    immediate: true, // 构造后立即开始渲染循环
    beforeRenderCallback: () => {
      // 每帧渲染前回调（可按需更新动画状态）
    },
    afterRenderCallback: () => {
      // 每帧渲染后回调（可按需读取渲染结果）
    },
  },

  // 控制器配置（type 缺省为 'orbit'）
  controlsOptions: {
    type: 'orbit', // 'orbit' | 'arcball'
    enableDamping: false, // 惯性阻尼
    dampingFactor: 0.05, // 阻尼系数
    autoRotate: false, // 自动旋转
    autoRotateSpeed: 2, // 自动旋转速度
    enableZoom: true, // 缩放
    zoomSpeed: 1, // 缩放速度
    enableRotate: true, // 旋转
    rotateSpeed: 1, // 旋转速度
    enablePan: true, // 平移
    panSpeed: 1, // 平移速度
    minDistance: 1, // 最小缩放距离
    maxDistance: 100, // 最大缩放距离
    minPolarAngle: 0, // 最小极角
    maxPolarAngle: Math.PI, // 最大极角
  },

  // 灯光配置（type 决定灯光类型，由 Viewer 声明式创建）
  lights: [
    { type: 'ambient', intensity: 0.5 }, // 环境光
    { type: 'directional', intensity: 2.5, position: [8, 12, 8], target: [0, 0, 0] }, // 平行光（用于阴影）
  ],

  // 模型配置（type 缺省按 URL 扩展名推断）
  models: [
    {
      type: 'glb',
      url: 'https://threejs.org/examples/models/gltf/Flamingo.glb',
      onLoad: (object) => {
        // Flamingo 原始尺寸约 400 单位，缩放后与演示物体处于同一量级
        object.scale.setScalar(0.02)
        object.position.set(3, 0, 0) // 加载完成后放置到一侧，避免与演示物体重叠
      },
    },
  ],

  // 射线拾取
  raycaster: true,
}

const { hoveredName, status, clipNames, currentClip, play, pause, resume, stop } =
  useAllFeaturesDemo(container, options)
</script>

<template>
  <section class="all-features-demo">
    <header class="all-features-demo__header">
      <h2 class="all-features-demo__title">全功能演示</h2>
      <p class="all-features-demo__desc">
        透视相机 + 轨道控制器 + 声明式灯光/模型 + 阴影 + 射线拾取 + 模型动画，覆盖常用子包能力。
      </p>
      <div class="all-features-demo__tags">
        <span class="all-features-demo__tag">camera · perspective</span>
        <span class="all-features-demo__tag">controls · orbit</span>
        <span class="all-features-demo__tag">lighting · directional</span>
        <span class="all-features-demo__tag">model · glb</span>
        <span class="all-features-demo__tag">shadow</span>
        <span class="all-features-demo__tag">raycaster</span>
        <span class="all-features-demo__tag">animation · AnimationPlayer</span>
      </div>
      <p class="all-features-demo__status">
        当前悬停：<span class="all-features-demo__hovered">{{ hoveredName || '—' }}</span>
      </p>
      <p class="all-features-demo__status">
        动画：<span class="all-features-demo__hovered">{{ currentClip || '—' }}</span>
        <span class="all-features-demo__hint">{{ status }}</span>
      </p>
      <div class="all-features-demo__controls">
        <button
          v-for="name in clipNames"
          :key="name"
          class="all-features-demo__button"
          :class="{ 'all-features-demo__button--active': currentClip === name }"
          type="button"
          @click="play(name)"
        >
          {{ name }}
        </button>
        <button class="all-features-demo__button" type="button" @click="pause">暂停</button>
        <button class="all-features-demo__button" type="button" @click="resume">恢复</button>
        <button class="all-features-demo__button" type="button" @click="stop">停止</button>
      </div>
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

.all-features-demo__hint {
  margin-left: 8px;
  color: #8a8a9a;
}

.all-features-demo__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.all-features-demo__button {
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

.all-features-demo__button:hover {
  background: #33334d;
}

.all-features-demo__button--active {
  color: #1b1b2f;
  background: #4ecdc4;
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
