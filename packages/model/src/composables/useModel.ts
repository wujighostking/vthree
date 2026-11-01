import { onBeforeUnmount, shallowRef, type ShallowRef } from 'vue'

import { Model } from '../model'
import type { ModelOptions } from '../schema'

export function useModel(options: ModelOptions): ShallowRef<Model> {
  const model = shallowRef(new Model(options))

  onBeforeUnmount(() => {
    model.value.destroys()
  })

  return model
}
