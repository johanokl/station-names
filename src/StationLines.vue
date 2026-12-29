<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import LineLabel from './LineLabel.vue'
import { lines } from './stations.js'

const props = defineProps({
  matches: { type: Array, required: true },
  answersVisible: Boolean,
  copy: { type: Object, required: true },
  language: { type: String, required: true },
})

const frame = ref(null)
const maxScale = { names: 1.2, compact: 1.2, badges: 1.12 }
const variants = Object.keys(maxScale)
const style = ref('names')
const scale = ref(1)
let observer
let fit

onMounted(() => {
  const lists = variants.map(name => frame.value.querySelector(`.line-hints-${name}`))
  fit = () => {
    if (!frame.value) return
    const height = frame.value.getBoundingClientRect().height
    for (const [index, list] of lists.entries()) {
      const variant = variants[index]
      list.style.setProperty('--hint-scale', 1)
      const nameSize = parseFloat(getComputedStyle(list.querySelector('.line-name')).fontSize)
      const badges = variant === 'badges'
      let low = badges ? .55 : Math.min(1, 14 / nameSize)
      let high = maxScale[variant]

      list.style.setProperty('--hint-scale', high)
      if (list.offsetHeight > height) {
        list.style.setProperty('--hint-scale', low)
        if (list.offsetHeight > height && !badges) continue
        // Find the largest label size that fits after the names reflow.
        for (let attempt = 0; attempt < 6; attempt++) {
          const size = (low + high) / 2
          list.style.setProperty('--hint-scale', size)
          if (list.offsetHeight <= height) low = size
          else high = size
        }
        list.style.setProperty('--hint-scale', low)
      }
      style.value = variant
      scale.value = Math.min(1, height / Math.max(1, list.offsetHeight))
      return
    }
  }
  observer = new ResizeObserver(fit)
  observer.observe(frame.value)
  fit()
  document.fonts?.ready.then(fit)
})

watch(() => [props.matches, props.language, props.answersVisible], () => fit?.(), { flush: 'post' })
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div ref="frame" class="line-hints" :class="{ 'line-hints-grouped': matches.length > 1 }">
    <ol
      v-for="variant in variants"
      :key="variant"
      class="line-hint-groups"
      :class="[`line-hints-${variant}`, { 'line-hints-hidden': variant !== style }]"
      :style="{ scale: variant === style ? scale : 1 }"
      :aria-hidden="variant !== style"
      role="list"
    >
      <li
        v-for="(match, index) in matches"
        :key="match.id"
        class="line-hint-group"
        :class="{ 'line-hint-single-route': match.routes.length === 1 }"
      >
        <p v-if="matches.length > 1" class="line-hint-heading">
          <span class="match-number" aria-hidden="true">{{ index + 1 }}</span>
          <span v-if="!answersVisible || variant === 'names'">{{ copy.kanaCount(match.kana.length) }}</span>
        </p>
        <ul class="line-list" role="list">
          <li v-for="id in match.routes" :key="id" :title="variant === 'badges' ? copy.line(lines[id]) : undefined">
            <LineLabel :line="lines[id]" :copy="copy" :language="language" :badge-only="variant === 'badges'" />
          </li>
        </ul>
      </li>
    </ol>
  </div>
</template>
