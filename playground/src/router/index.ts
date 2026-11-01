import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/perspective-orbit',
      name: 'perspective-orbit',
      component: () => import('@/views/PerspectiveOrbitDemo.vue'),
    },
    {
      path: '/perspective-arcball',
      name: 'perspective-arcball',
      component: () => import('@/views/PerspectiveArcballDemo.vue'),
    },
    {
      path: '/orthographic-orbit',
      name: 'orthographic-orbit',
      component: () => import('@/views/OrthographicOrbitDemo.vue'),
    },
    {
      path: '/orthographic-arcball',
      name: 'orthographic-arcball',
      component: () => import('@/views/OrthographicArcballDemo.vue'),
    },
    {
      path: '/raycaster',
      name: 'raycaster',
      component: () => import('@/views/RaycasterDemo.vue'),
    },
    {
      path: '/shadow',
      name: 'shadow',
      component: () => import('@/views/ShadowDemo.vue'),
    },
    {
      path: '/model',
      name: 'model',
      component: () => import('@/views/ModelDemo.vue'),
    },
    {
      path: '/all-features',
      name: 'all-features',
      component: () => import('@/views/AllFeaturesDemo.vue'),
    },
    {
      path: '/animation',
      name: 'animation',
      component: () => import('@/views/AnimationDemo.vue'),
    },
  ],
})

export default router
