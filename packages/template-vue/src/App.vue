<script setup lang="ts">
import { Viewer } from '@vthree/viewer'
import { BoxGeometry, Mesh, MeshBasicMaterial } from 'three'

const viewer = new Viewer()

const geometry = new BoxGeometry(20, 20, 20)
const material = new MeshBasicMaterial({ color: 0xff0000 })
const mesh = new Mesh(geometry, material)

viewer.add(mesh)
</script>

<template>
  <div>
    <!--    <router-view />-->
  </div>
</template>

<style scoped></style>
