<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { kanaJapanese } from './strings.js'

const props = defineProps({
  station: { type: Object, required: true },
  language: { type: String, required: true },
  hiddenLabel: { type: String, required: true },
  revealed: Boolean,
})

const kanaMode = computed(() => props.language === kanaJapanese)
const kana = computed(() => Array.from(
  kanaMode.value ? props.station.kanaName.replaceAll('・', '') : props.station.kana,
))
const space = ref(null)
const layout = ref(null)
let observer

function fitTiles() {
  if (!space.value) return
  const { width, height, columnGap, fontSize } = getComputedStyle(space.value)
  const inlineSpace = parseFloat(width)
  const blockSpace = parseFloat(height)
  const gap = parseFloat(columnGap)
  const limit = parseFloat(fontSize)
  const count = kana.value.length
  const oneRow = Math.min(limit, blockSpace, (inlineSpace - (count - 1) * gap) / count)
  const minimumGain = count > 8 ? .5 : 3
  let best = { columns: count, size: oneRow }

  // Keep short readings together when a single row is already comfortably readable.
  if (count > 8 || oneRow < Math.min(32, limit)) {
    for (let rows = 2; rows <= count; rows++) {
      const columns = Math.ceil(count / rows)
      const size = Math.min(
        limit,
        (inlineSpace - (columns - 1) * gap) / columns,
        (blockSpace - (rows - 1) * gap) / rows,
      )
      if (size > best.size + minimumGain) best = { columns, size }
    }
  }

  if (best.size > 0) {
    layout.value = { '--tile-columns': best.columns, '--tile-size': `${best.size}px` }
  }
}

onMounted(() => {
  fitTiles()
  observer = new ResizeObserver(fitTiles)
  observer.observe(space.value)
})
watch(kana, fitTiles, { flush: 'post' })
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div class="reading-tiles">
    <span ref="space" class="tile-space" aria-hidden="true"></span>
    <div
      class="kana"
      :lang="kanaMode ? kanaJapanese : 'ja-Hira'"
      :style="layout ?? { '--tile-columns': kana.length }"
    >
      <span
        v-for="(character, index) in kana"
        :key="index"
        class="tile"
        :class="{
          'tile-edge': index === 0 || index === kana.length - 1,
          'tile-hidden': !revealed && index !== 0 && index !== kana.length - 1,
        }"
      >
        <template v-if="revealed || index === 0 || index === kana.length - 1">{{ character }}</template>
        <span v-else class="visually-hidden" :lang="language">{{ hiddenLabel }}</span>
      </span>
    </div>
  </div>

  <div v-if="revealed" class="answer">
    <p class="station-name" :lang="kanaMode ? kanaJapanese : 'ja'">{{ kanaMode ? station.kanaName : station.name }}</p>
    <p v-if="station.signName" class="sign-name" lang="en">{{ station.signName }}</p>
    <p class="romaji" lang="en">{{ station.romaji }}</p>
  </div>
</template>
