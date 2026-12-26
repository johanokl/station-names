<script setup>
import { kanaJapanese } from './strings.js'

defineProps({
  line: { type: Object, required: true },
  copy: { type: Object, required: true },
  language: { type: String, required: true },
})
</script>

<template>
  <span class="line-label">
    <span class="line-badge" :style="{ '--line-color': line.color }">
      {{ language === kanaJapanese && line.badge === '新' ? 'しん' : line.badge }}
    </span>
    <span>
      <span class="line-name">{{ copy.line(line) }}</span>
      <small :lang="language.startsWith('ja') ? 'en' : 'ja'">{{ copy.secondary(line) }}</small>
    </span>
  </span>
</template>
