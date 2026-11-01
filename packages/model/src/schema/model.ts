import type { AnimationClip, LoadingManager, Object3D } from 'three'

export type ModelType = 'gltf' | 'glb' | 'obj' | 'fbx' | 'dae' | 'stl' | 'ply' | '3mf' | 'vox'

export interface LoadedModel {
  /** 挂载到场景的根对象 */
  scene: Object3D
  /** 模型附带的动画片段（gltf/glb、dae、fbx 等格式） */
  animations?: AnimationClip[]
  /** 各格式特有的附加数据（如 gltf 的 cameras、asset 等 scene 之外的属性） */
  [key: string]: unknown
}

export interface ModelOptions {
  type?: ModelType
  url: string

  loadingManager?: LoadingManager

  onProgress?: (event: ProgressEvent) => void
  onLoad?: (object: Object3D) => void
  onError?: (error: unknown) => void
}
