<script setup lang="ts">
import { demoConfigList } from '@/configs'
</script>

<template>
  <div class="home">
    <h1 class="home__title">VThree Playground</h1>
    <p class="home__subtitle">根据子包（camera / controls）内分类组合出的配置配型</p>

    <ul class="home__list">
      <li v-for="config in demoConfigList" :key="config.id" class="home__item">
        <RouterLink class="home__link" :to="`/${config.id}`">
          <span class="home__name">{{ config.name }}</span>
          <span class="home__desc">{{ config.description }}</span>
          <span class="home__meta">{{ config.cameraKind }} × {{ config.controlsKind }}</span>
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
