<script setup>
import { ChevronDown, Languages } from '@lucide/vue'
import { kanaJapanese, languages } from './strings.js'

defineProps({ label: { type: String, required: true } })
const language = defineModel({ type: String, required: true })
const flags = { en: '🇬🇧', sv: '🇸🇪', ja: '🇯🇵', [kanaJapanese]: '🇯🇵' }
</script>

<template>
  <label class="language-control">
    <Languages :size="17" aria-hidden="true" />
    <select v-model="language" :aria-label="label">
      <option v-for="(name, id) in languages" :key="id" :value="id" :lang="id">{{ flags[id] }} {{ name }}</option>
    </select>
    <ChevronDown :size="13" aria-hidden="true" />
  </label>
</template>
