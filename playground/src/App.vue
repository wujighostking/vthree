<script setup lang="ts">
const navLinks = [
  { id: 'all-features', name: '全功能演示' },
  { id: 'perspective-orbit', name: '透视相机 + 轨道控制器' },
  { id: 'perspective-arcball', name: '透视相机 + 弧球控制器' },
  { id: 'orthographic-orbit', name: '正交相机 + 轨道控制器' },
  { id: 'orthographic-arcball', name: '正交相机 + 弧球控制器' },
  { id: 'raycaster', name: '射线拾取' },
  { id: 'shadow', name: '阴影' },
  { id: 'animation', name: '动画' },
]
</script>

<template>
  <div class="app">
    <aside class="app__sidebar">
      <h1 class="app__logo">VThree</h1>
      <nav class="app__nav">
        <RouterLink class="app__link" to="/">总览</RouterLink>
        <RouterLink v-for="link in navLinks" :key="link.id" class="app__link" :to="`/${link.id}`">
          {{ link.name }}
        </RouterLink>
      </nav>
    </aside>

    <main class="app__main">
      <RouterView />
    </main>
  </div>
</template>

<style>
html,
body,
#app {
  margin: 0;
  padding: 0;
}

body {
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    Arial,
    sans-serif;
}
</style>

<style scoped>
.app {
  display: flex;
  min-height: 100vh;
  color: #f2f2f8;
  background: #16161f;
}

.app__sidebar {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 220px;
  flex-shrink: 0;
  padding: 24px 16px;
  border-right: 1px solid #2a2a3d;
}

.app__logo {
  margin: 0;
  padding: 0 8px;
  font-size: 20px;
}

.app__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.app__link {
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  color: #b8b8cc;
  text-decoration: none;
  transition:
    color 0.2s,
    background-color 0.2s;
}

.app__link:hover {
  color: #f2f2f8;
  background: #23232f;
}

.app__link.router-link-active {
  color: #ffffff;
  background: #33334d;
}

.app__main {
  flex: 1;
  padding: 24px;
}
</style>
