<script setup>
import { computed, ref, watch } from 'vue'
import LineLabel from './LineLabel.vue'
import { gameLineGroups, gameLines, lines, playableStations, stations, toHiragana } from './stations.js'
import { kanaJapanese } from './strings.js'

const props = defineProps({
  copy: { type: Object, required: true },
  language: { type: String, required: true },
  enabled: { type: Array, required: true },
  disabled: { type: Set, required: true },
  showSplash: { type: Boolean, required: true },
  matchStations: { type: Boolean, required: true },
})
const emit = defineEmits(['apply'])
const dialog = ref(null)
const section = ref('lines')
const draftLines = ref([])
const draftDisabled = ref(new Set())
const draftSplash = ref(true)
const draftMatches = ref(true)
const query = ref('')
const lineFilter = ref('')
const stationList = ref(null)
const japanese = computed(() => props.language.startsWith('ja'))
const stationCount = computed(() => playableStations(draftLines.value, draftDisabled.value).length)

function searchKey(text) {
  const plain = text.normalize('NFKD').replace(/\u0304/g, '').normalize('NFC')
  return toHiragana(plain.toLowerCase()).replace(/[\s・\p{Dash_Punctuation}]+/gu, '')
}

const stationOptions = stations.map((station) => ({
  ...station,
  searchTerms: [station.name, station.kanaName, station.romaji, station.signName].filter(Boolean).map(searchKey),
}))
const orderedStations = computed(() => {
  const field = japanese.value ? 'kana' : 'romaji'
  const { compare } = new Intl.Collator(japanese.value ? 'ja' : props.language)
  return [...stationOptions].sort((a, b) => compare(a[field], b[field]))
})
const visibleStations = computed(() => {
  const term = searchKey(query.value)
  return orderedStations.value.filter((station) =>
    (!lineFilter.value || station.playableLines.includes(lineFilter.value)) &&
    station.searchTerms.some((name) => name.includes(term)),
  )
})

watch([query, lineFilter], () => {
  if (stationList.value) stationList.value.scrollTop = 0
})

function open(initialSection = 'lines') {
  section.value = initialSection
  draftLines.value = [...props.enabled]
  draftDisabled.value = new Set(props.disabled)
  draftSplash.value = props.showSplash
  draftMatches.value = props.matchStations
  query.value = ''
  lineFilter.value = ''
  dialog.value.showModal()
}

function setStationEnabled(id, enabled) {
  if (enabled) draftDisabled.value.delete(id)
  else draftDisabled.value.add(id)
}

function apply() {
  const selectedLines = gameLines.filter((id) => draftLines.value.includes(id))
  emit('apply', selectedLines, new Set(draftDisabled.value), draftSplash.value, draftMatches.value)
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="settings-dialog" aria-labelledby="settings-title" @cancel="apply">
    <div class="settings-header">
      <h2 id="settings-title">{{ copy.settings }}</h2>
      <div class="settings-sections">
        <button
          class="button"
          type="button"
          :aria-pressed="section === 'lines'"
          aria-controls="line-settings"
          @click="section = 'lines'"
        >{{ copy.chooseLines }}</button>
        <button
          class="button"
          type="button"
          :aria-pressed="section === 'stations'"
          aria-controls="station-settings"
          @click="section = 'stations'"
        >{{ copy.chooseStations }}</button>
        <button
          class="button"
          type="button"
          :aria-pressed="section === 'display'"
          aria-controls="display-settings"
          @click="section = 'display'"
        >{{ copy.display }}</button>
      </div>
    </div>

    <section v-show="section === 'lines'" id="line-settings" class="settings-panel" :aria-label="copy.chooseLines">
      <p>{{ copy.settingsHelp }}</p>
      <div class="selection-actions">
        <button type="button" @click="draftLines = [...gameLines]">{{ copy.selectAll }}</button>
        <button type="button" @click="draftLines = []">{{ copy.clear }}</button>
      </div>
      <div class="settings-options">
        <section
          v-for="group in gameLineGroups"
          :key="group.id"
          class="line-network"
          :aria-labelledby="`network-${group.id}`"
        >
          <h3 :id="`network-${group.id}`">{{ copy.network(group) }}</h3>
          <div class="line-network-options">
            <label v-for="id in group.lineIds" :key="id" class="line-option">
              <LineLabel :line="lines[id]" :copy="copy" :language="language" />
              <input v-model="draftLines" type="checkbox" :value="id" />
            </label>
          </div>
        </section>
      </div>
    </section>

    <section v-show="section === 'stations'" id="station-settings" class="settings-panel" :aria-label="copy.chooseStations">
      <p>{{ copy.stationSettingsHelp }}</p>
      <div class="station-filters">
        <input
          v-model="query"
          type="search"
          :aria-label="copy.searchStations"
          :placeholder="copy.searchStations"
          autocomplete="off"
        />
        <select v-model="lineFilter" :aria-label="copy.stationLineFilter">
          <option value="">{{ copy.allLines }}</option>
          <optgroup v-for="group in gameLineGroups" :key="group.id" :label="copy.network(group)">
            <option v-for="id in group.lineIds" :key="id" :value="id">{{ copy.line(lines[id]) }}</option>
          </optgroup>
        </select>
      </div>
      <div class="selection-actions">
        <button type="button" :disabled="!draftDisabled.size" @click="draftDisabled.clear()">
          {{ copy.enableAllStations }}
        </button>
      </div>
      <div v-if="section === 'stations'" ref="stationList" class="settings-options">
        <p v-if="visibleStations.length === 0" class="no-station-matches" role="status">{{ copy.noMatches }}</p>
        <label v-for="station in visibleStations" :key="station.id" class="line-option station-option">
          <span>
            <span class="line-name" :lang="japanese ? language : 'en'">
              {{ japanese ? (language === kanaJapanese ? station.kanaName : station.name) : (station.signName ?? station.romaji) }}
            </span>
            <small :lang="japanese ? 'en' : 'ja'">{{ japanese ? station.romaji : station.name }}</small>
            <small>{{ station.playableLines.map((id) => copy.line(lines[id])).join(' · ') }}</small>
          </span>
          <input
            type="checkbox"
            :value="station.id"
            :checked="!draftDisabled.has(station.id)"
            @change="setStationEnabled(station.id, $event.target.checked)"
          />
        </label>
      </div>
    </section>

    <section v-show="section === 'display'" id="display-settings" class="settings-panel" :aria-label="copy.display">
      <div class="settings-options">
        <label class="line-option display-option">
          <span>
            <span class="line-name">{{ copy.matchStations }}</span>
            <small>{{ copy.matchStationsHelp }}</small>
          </span>
          <input v-model="draftMatches" type="checkbox" />
        </label>
        <label class="line-option display-option">
          <span>
            <span class="line-name">{{ copy.showSplash }}</span>
            <small>{{ copy.splashWhen }}</small>
          </span>
          <input v-model="draftSplash" type="checkbox" />
        </label>
      </div>
    </section>

    <form method="dialog" class="settings-footer" @submit="apply">
      <div class="settings-summary" aria-live="polite">
        <span>{{ copy.lineCount(draftLines.length) }}</span>
        <span>{{ copy.stationCount(stationCount) }}</span>
      </div>
      <button class="button button-primary">{{ copy.done }}</button>
    </form>
  </dialog>
</template>
