<script setup lang="ts">
const demos = [
  {
    id: 'all-features',
    name: '全功能演示',
    description: '透视相机 + 轨道控制器 + 阴影 + 射线拾取的综合示例。',
    cameraKind: 'perspective',
    controlsKind: 'orbit',
  },
  {
    id: 'perspective-orbit',
    name: '透视相机 + 轨道控制器',
    description: '最通用的 3D 展示组合，支持旋转、缩放与平移。',
    cameraKind: 'perspective',
    controlsKind: 'orbit',
  },
  {
    id: 'perspective-arcball',
    name: '透视相机 + 弧球控制器',
    description: '近大远小透视配合弧球式旋转，交互更自由。',
    cameraKind: 'perspective',
    controlsKind: 'arcball',
  },
  {
    id: 'orthographic-orbit',
    name: '正交相机 + 轨道控制器',
    description: '无透视形变，适合工程制图与正交观察。',
    cameraKind: 'orthographic',
    controlsKind: 'orbit',
  },
  {
    id: 'orthographic-arcball',
    name: '正交相机 + 弧球控制器',
    description: '正交投影下的弧球交互，便于观察物体尺寸比例。',
    cameraKind: 'orthographic',
    controlsKind: 'arcball',
  },
  {
    id: 'raycaster',
    name: '射线拾取',
    description: '鼠标悬停拾取场景物体，命中对象高亮显示。',
    cameraKind: 'perspective',
    controlsKind: 'orbit',
  },
  {
    id: 'shadow',
    name: '阴影',
    description: '平行光投射实时阴影，立方体与球体在平面上留下投影。',
    cameraKind: 'perspective',
    controlsKind: 'orbit',
  },
  {
    id: 'model',
    name: '模型加载',
    description: '按类型加载 GLB 模型，通过 LoadingManager 统一管理加载进度。',
    cameraKind: 'perspective',
    controlsKind: 'orbit',
  },
  {
    id: 'animation',
    name: '动画',
    description: '基于 AnimationMixer 播放关键帧动画片段，支持切换与淡入淡出。',
    cameraKind: 'perspective',
    controlsKind: 'orbit',
  },
]
</script>

<template>
  <div class="home">
    <h1 class="home__title">VThree Playground</h1>
    <p class="home__subtitle">根据子包（camera / controls）内分类组合出的配置配型</p>

    <ul class="home__list">
      <li v-for="demo in demos" :key="demo.id" class="home__item">
        <RouterLink class="home__link" :to="`/${demo.id}`">
          <span class="home__name">{{ demo.name }}</span>
          <span class="home__desc">{{ demo.description }}</span>
          <span class="home__meta">{{ demo.cameraKind }} × {{ demo.controlsKind }}</span>
        </RouterLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.home__title {
  margin: 0;
  font-size: 28px;
}

.home__subtitle {
  margin: 0;
  color: #8a8a9a;
}

.home__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.home__link {
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 100%;
  padding: 16px;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  text-decoration: none;
  transition: border-color 0.2s;
}

.home__link:hover {
  border-color: #5a5a80;
}

.home__name {
  font-size: 16px;
  font-weight: 600;
  color: #f2f2f8;
}

.home__desc {
  font-size: 13px;
  color: #8a8a9a;
}

.home__meta {
  font-size: 12px;
  color: #6a6a8a;
}
</style>
