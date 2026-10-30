import {
  Color,
  Euler,
  Scene as ThreeScene,
  TextureLoader,
  VideoTexture,
  type Material,
  type Object3D,
  type Texture,
} from 'three'

import type { Options, SceneBackground } from '../schema'

export class Scene extends ThreeScene {
  constructor(options?: Options) {
    super()
    this.setBackground(options?.background ?? null)
    this.setBackgroundBlurriness(options?.backgroundBlurriness ?? 0)
    this.setBackgroundIntensity(options?.backgroundIntensity ?? 1)
    this.setBackgroundRotation(options?.backgroundRotation ?? new Euler())
  }

  setBackground(background: SceneBackground | null) {
    this.background = this.resolveBackground(background)
  }

  setBackgroundBlurriness(blurriness: number) {
    this.backgroundBlurriness = blurriness
  }

  setBackgroundIntensity(intensity: number) {
    this.backgroundIntensity = intensity
  }

  setBackgroundRotation(rotation: Euler) {
    this.backgroundRotation = rotation
  }

  destroys() {
    this.disposeBackground()
    this.traverse((object) => this.disposeObject(object))
    this.clear()
  }

  private resolveBackground(background: SceneBackground | null): Color | Texture | null {
    if (background === null) return null

    switch (background.type) {
      case 'color':
        return new Color(background.url)
      case 'video': {
        return new VideoTexture(createVideoElement(background.url))
      }
      case 'texture':
      default:
        return new TextureLoader().load(background.url)
    }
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
      if (this.isTexture(value)) {
        this.disposeTexture(value)
      }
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
    if ((texture as { isVideoTexture?: unknown }).isVideoTexture === true) {
      const video = texture.image as HTMLVideoElement | undefined
      video?.pause()
      video?.removeAttribute('src')
      video?.load()
    }
    texture.dispose()
  }

  private disposeBackground() {
    if (this.background && this.isTexture(this.background)) {
      this.disposeTexture(this.background)
    }
  }
}

export function createVideoElement(url: string) {
  const video = document.createElement('video')
  video.src = url
  video.loop = true
  video.muted = true
  video.playsInline = true
  video.autoplay = true

  return video
}
