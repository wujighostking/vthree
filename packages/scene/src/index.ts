import { Color, Euler, Scene as ThreeScene, TextureLoader, VideoTexture, type Texture } from 'three'

export type SceneBackgroundType = 'color' | 'texture' | 'video'

export interface SceneBackground {
  type: SceneBackgroundType
  url: string
}

export interface Options {
  background?: SceneBackground | null
  backgroundBlurriness?: number
  backgroundIntensity?: number
  backgroundRotation?: Euler
}

export class Scene extends ThreeScene {
  private animationId: number = 0

  constructor(options?: Options) {
    super()
    this.setBackground(options?.background ?? null)
    this.setBackgroundBlurriness(options?.backgroundBlurriness ?? 0)
    this.setBackgroundIntensity(options?.backgroundIntensity ?? 1)
    this.setBackgroundRotation(options?.backgroundRotation ?? new Euler())
  }

  stop() {
    cancelAnimationFrame(this.animationId)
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

  private resolveBackground(background: SceneBackground | null): Color | Texture | null {
    if (background === null) {
      return null
    }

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

  destroys() {
    this.stop()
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
