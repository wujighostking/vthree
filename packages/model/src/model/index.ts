import {
  Group,
  LoadingManager,
  Mesh,
  MeshStandardMaterial,
  type Material,
  type Object3D,
  type Texture,
} from 'three'
import { ThreeMFLoader } from 'three/addons/loaders/3MFLoader.js'
import { ColladaLoader } from 'three/addons/loaders/ColladaLoader.js'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'
import { PLYLoader } from 'three/addons/loaders/PLYLoader.js'
import { STLLoader } from 'three/addons/loaders/STLLoader.js'
import { VOXLoader } from 'three/addons/loaders/VOXLoader.js'

import type { LoadedModel, ModelOptions, ModelType } from '../schema'

const modelTypeByExtension: Record<string, ModelType> = {
  '3mf': '3mf',
  dae: 'dae',
  fbx: 'fbx',
  glb: 'glb',
  gltf: 'gltf',
  obj: 'obj',
  ply: 'ply',
  stl: 'stl',
  vox: 'vox',
}

export function resolveModelType(url: string): ModelType {
  const extension = url.split('.').pop()?.toLowerCase()
  return extension ? (modelTypeByExtension[extension] ?? 'gltf') : 'gltf'
}

export class Model extends Group {
  private readonly loadingManager: LoadingManager
  private loadPromise: Promise<LoadedModel>
  private destroyed = false

  constructor(options: ModelOptions) {
    super()
    this.loadingManager = options.loadingManager ?? new LoadingManager()
    this.loadPromise = this.loadModel(options)
    this.loadPromise.catch(() => {})
  }

  get promise(): Promise<LoadedModel> {
    return this.loadPromise
  }

  getLoadingManager(): LoadingManager {
    return this.loadingManager
  }

  private async loadModel(options: ModelOptions): Promise<LoadedModel> {
    const { url, type = resolveModelType(url), onProgress, onLoad, onError } = options

    try {
      const model = await this.loadObject(type, url, onProgress)

      if (this.destroyed) {
        this.disposeObject(model.scene)
        return model
      }

      this.add(model.scene)
      onLoad?.(model.scene)
      return model
    } catch (error) {
      onError?.(error)
      throw error
    }
  }

  private async loadObject(
    type: ModelType,
    url: string,
    onProgress?: (event: ProgressEvent) => void,
  ): Promise<LoadedModel> {
    switch (type) {
      case 'obj':
        return { scene: await new OBJLoader(this.loadingManager).loadAsync(url, onProgress) }
      case 'fbx':
        return { scene: await new FBXLoader(this.loadingManager).loadAsync(url, onProgress) }
      case '3mf':
        return { scene: await new ThreeMFLoader(this.loadingManager).loadAsync(url, onProgress) }
      case 'stl': {
        const geometry = await new STLLoader(this.loadingManager).loadAsync(url, onProgress)
        return { scene: new Mesh(geometry, new MeshStandardMaterial()) }
      }
      case 'ply': {
        const geometry = await new PLYLoader(this.loadingManager).loadAsync(url, onProgress)
        return { scene: new Mesh(geometry, new MeshStandardMaterial()) }
      }
      case 'dae': {
        const collada = await new ColladaLoader(this.loadingManager).loadAsync(url, onProgress)
        if (!collada) throw new Error(`Failed to load Collada model: ${url}`)
        return collada as unknown as LoadedModel
      }
      case 'vox': {
        const vox = await new VOXLoader(this.loadingManager).loadAsync(url, onProgress)
        return vox as unknown as LoadedModel
      }
      case 'gltf':
      case 'glb':
      default: {
        const gltf = await new GLTFLoader(this.loadingManager).loadAsync(url, onProgress)
        return gltf as unknown as LoadedModel
      }
    }
  }

  destroys() {
    if (this.destroyed) return
    this.destroyed = true

    this.traverse((object) => this.disposeObject(object))
    this.clear()
  }

  private disposeObject(object: Object3D) {
    const { geometry, material } = object as Object3D & {
      geometry?: { dispose(): void }
      material?: Material | Material[]
    }

    geometry?.dispose()

    if (!material) return

    const materials = Array.isArray(material) ? material : [material]
    materials.forEach((item) => this.disposeMaterial(item))
  }

  private disposeMaterial(material: Material) {
    for (const value of Object.values(material)) {
      if (this.isTexture(value)) this.disposeTexture(value)
    }
    material.dispose()
  }

  private isTexture(value: unknown): value is Texture {
    return (
      typeof value === 'object' &&
      value !== null &&
      (value as { isTexture?: unknown }).isTexture === true
    )
  }

  private disposeTexture(texture: Texture) {
    texture.dispose()
  }
}
