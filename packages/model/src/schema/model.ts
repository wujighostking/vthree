import type { LoadingManager, Object3D } from 'three'

export type ModelType = 'gltf' | 'glb' | 'obj' | 'fbx' | 'dae' | 'stl' | 'ply' | '3mf' | 'vox'

export interface ModelOptions {
  type?: ModelType
  url: string

  loadingManager?: LoadingManager

  onProgress?: (event: ProgressEvent) => void
  onLoad?: (object: Object3D) => void
  onError?: (error: unknown) => void
}
