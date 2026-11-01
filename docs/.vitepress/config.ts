import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'vthree',
  description: '基于 three.js 的 3D 场景构建库文档',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    siteTitle: 'vthree',
    nav: [
      { text: '指南', link: '/guide/introduction', activeMatch: '/guide/' },
      { text: 'API', link: '/api/viewer', activeMatch: '/api/' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '介绍', link: '/guide/introduction' },
            { text: '快速开始', link: '/guide/getting-started' },
          ],
        },
      ],
      '/api/': [
        {
          text: 'API 参考',
          items: [
            { text: 'Viewer 查看器', link: '/api/viewer' },
            { text: 'Scene 场景', link: '/api/scene' },
            { text: 'Camera 相机', link: '/api/camera' },
            { text: 'WebGLRenderer 渲染器', link: '/api/renderer' },
            { text: 'Lighting 灯光', link: '/api/lighting' },
            { text: 'Model 模型', link: '/api/model' },
            { text: 'Animation 动画', link: '/api/animation' },
            { text: 'Controls 控制器', link: '/api/controls' },
            { text: 'Raycaster 射线拾取', link: '/api/raycaster' },
            { text: 'Shadow 阴影', link: '/api/shadow' },
            { text: 'vthree 主入口', link: '/api/vthree' },
          ],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/wujighostking/vthree' }],

    footer: {
      message: '基于 three.js 构建',
      copyright: 'MIT License',
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '最后更新于' },
  },
})
