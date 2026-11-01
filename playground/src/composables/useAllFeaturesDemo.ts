import { Shadow } from '@vthree/shadow'
import type { Options as ViewerOptions } from '@vthree/viewer'
import { Viewer } from '@vthree/viewer'
import {
  BoxGeometry,
  ConeGeometry,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
  Timer,
  TorusGeometry,
  type BufferGeometry,
} from 'three'
import { onBeforeUnmount, onMounted, ref, shallowRef, type Ref } from 'vue'

import { useModelAnimation } from './useModelAnimation'
import { createViewer } from './useViewer'

/** 射线拾取命中时的自发光高亮色 */
const HIGHLIGHT_COLOR = '#ffd166'

/**
 * 全功能演示的组合式函数：
 * 在单个 Viewer 中同时启用「阴影」「射线拾取」与「模型动画」，并挂载一套可投影、可拾取的演示物体。
 *
 * @param container 挂载 Viewer 画布的 DOM 容器引用
 * @param options   Viewer 配置项（需开启 raycaster，见页面传入的 `raycaster: true`；`models` 中的模型需附带 animation clips）
 * @returns 当前悬停物体的名称 `hoveredName`、动画加载状态 `status`、片段名列表 `clipNames`、当前片段 `currentClip`，以及播放控制方法
 */
export function useAllFeaturesDemo(container: Ref<HTMLElement | null>, options: ViewerOptions) {
  const viewer = shallowRef<Viewer | null>(null)
  const hoveredName = ref('')
  const status = ref('加载中…')
  const animation = useModelAnimation()

  const timer = new Timer()

  onMounted(() => {
    const element = container.value
    if (!element) return

    // 记录上一次命中的物体，用于在离开时恢复其原始颜色
    let lastHit: Mesh | undefined

    const instance = createViewer(element, {
      ...options,
      webGLRendererOptions: {
        ...options.webGLRendererOptions,
        // 每帧渲染前推进动画混音器，使模型动画持续更新
        beforeRenderCallback: () => {
          options.webGLRendererOptions?.beforeRenderCallback?.()
          timer.update()
          animation.update(timer.getDelta())
        },
      },
      onPick: (intersection) => {
        if (lastHit) setEmissive(lastHit, '#000000')

        const hit = intersection?.object as Mesh | undefined
        // 仅高亮带名称的演示物体，忽略无名称的地面等场景对象
        const pickable = hit?.name ? hit : undefined
        if (pickable) setEmissive(pickable, HIGHLIGHT_COLOR)

        lastHit = pickable
        hoveredName.value = pickable?.name ?? ''
      },
    })

    setupScene(instance)
    initModelAnimation(instance)

    viewer.value = instance
  })

  onBeforeUnmount(() => {
    animation.dispose()
    viewer.value?.destroys()
    viewer.value = null
  })

  /**
   * 绑定声明式加载的模型动画：模型由 options.models 创建，
   * 加载结果中的 animations 即模型自带的动画片段。
   */
  function initModelAnimation(instance: Viewer) {
    const model = instance.getModels()[0]
    if (!model) {
      status.value = '未配置模型'
      return
    }

    model.promise
      .then((loaded) => {
        animation.attach(loaded)
        status.value = animation.clipNames.value.length ? '加载完成' : '模型无动画片段'
      })
      .catch(() => {
        status.value = '加载失败'
      })
  }

  return {
    hoveredName,
    status,
    clipNames: animation.clipNames,
    currentClip: animation.currentClip,
    play: animation.play,
    pause: animation.pause,
    resume: animation.resume,
    stop: animation.stop,
  }
}

/**
 * 搭建演示场景：取用 options.lights 声明式创建的平行光作为阴影光源，
 * 添加阴影接收地面与可拾取物体，并启用实时阴影。
 */
function setupScene(viewer: Viewer) {
  // 灯光已通过 options.lights 声明式创建，这里取出平行光作为阴影光源
  const directional = viewer
    .getLights()
    .find((light): light is DirectionalLight => light instanceof DirectionalLight)

  const renderer = viewer.getRenderer()
  if (!renderer || !directional) return

  // 地面：绕 X 轴旋转 90° 平铺，作为阴影接收体
  const plane = new Mesh(new PlaneGeometry(16, 16), new MeshStandardMaterial({ color: '#9a9aa8' }))
  plane.rotation.x = -Math.PI / 2

  const objects = createDemoObjects()
  // 平行光的目标对象需加入场景，阴影方向才会生效
  viewer.add(directional.target, plane, ...objects)

  // 以平行光为光源，让演示物体投射阴影到地面上
  new Shadow({
    renderer,
    light: directional,
    casters: objects,
    receivers: [plane],
    mapSize: [2048, 2048],
    camera: { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 },
  })
}

/**
 * 创建四个演示物体（立方体、球体、圆锥、圆环），均具备名称以便射线拾取显示。
 */
function createDemoObjects(): Mesh[] {
  const cube = createMesh(new BoxGeometry(2, 2, 2), '#4ecdc4', [-1.8, 1, -1.2], '立方体')
  const sphere = createMesh(new SphereGeometry(1.2, 32, 32), '#ff6b6b', [1.8, 1.2, -1.2], '球体')
  const cone = createMesh(new ConeGeometry(1.2, 2.4, 32), '#ffe66d', [-1.8, 1.2, 1.2], '圆锥')
  const torus = createMesh(new TorusGeometry(1.2, 0.4, 16, 64), '#a29bfe', [1.8, 0.4, 1.2], '圆环')
  // 圆环默认垂直于屏幕，旋转使其平躺在地面上
  torus.rotation.x = Math.PI / 2

  return [cube, sphere, cone, torus]
}

/**
 * 创建一个标准材质、可投射阴影的网格物体。
 */
function createMesh(
  geometry: BufferGeometry,
  color: string,
  position: [number, number, number],
  name: string,
) {
  const mesh = new Mesh(geometry, new MeshStandardMaterial({ color }))
  mesh.position.set(...position)
  mesh.name = name

  return mesh
}

/** 设置物体的自发光颜色，用于射线拾取高亮。 */
function setEmissive(object: Mesh, color: string) {
  const material = object.material as MeshStandardMaterial
  material.emissive.set(color)
}
