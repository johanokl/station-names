<script setup>
import { ArrowLeft, ArrowRight, Eye, EyeOff, House, MapPin, Route, Settings } from '@lucide/vue'
import { computed, nextTick, ref, shallowReactive, watch } from 'vue'
import LanguageSelect from './LanguageSelect.vue'
import LineLabel from './LineLabel.vue'
import SettingsDialog from './SettingsDialog.vue'
import SplashScreen from './SplashScreen.vue'
import {
  gameLines, gameLinesV2, gameLinesV3, gameLinesV4, gameLinesV5, gameLinesV6, lines,
  originalGameLines, playableStations, preKobeGameLines, stations,
} from './stations.js'
import { kanaJapanese, languages, strings } from './strings.js'

const storageKey = 'station-names-settings'
let saved
try {
  saved = JSON.parse(localStorage.getItem(storageKey))
} catch {
  saved = null
}

const language = ref(Object.hasOwn(languages, saved?.language) ? saved.language : 'ja')
const savedLines = Array.isArray(saved?.lines) ? saved.lines : gameLines
// Expand the old all-lines selection while keeping saved custom selections.
const hasRemovedLines = savedLines.some((id) => !gameLines.includes(id))
const previousDefaults = [
  originalGameLines,
  preKobeGameLines,
  hasRemovedLines ? preKobeGameLines : gameLinesV2,
  gameLinesV3,
  gameLinesV4,
  gameLinesV5,
  gameLinesV6,
]
const oldDefaults = previousDefaults[saved?.version ?? 0]?.every((id) => savedLines.includes(id))
const enabled = ref(oldDefaults ? [...gameLines] : gameLines.filter((id) => savedLines.includes(id)))
const savedDisabled = new Set(Array.isArray(saved?.disabledStations) ? saved.disabledStations : [])
const disabled = ref(new Set(stations.map((station) => station.id).filter((id) => savedDisabled.has(id))))
const splashEnabled = ref(saved?.showSplash !== false)
const showSplash = ref(splashEnabled.value)
const copy = computed(() => strings[language.value])
const kanaMode = computed(() => language.value === kanaJapanese)
const eligible = computed(() => playableStations(enabled.value, disabled.value))

const settings = ref(null)
const gameTitle = ref(null)
const splashScreen = ref(null)
const history = shallowReactive([])
const position = ref(0)
const showAnswer = ref(false)
const showLines = ref(false)
const station = computed(() => history[position.value])
const kana = computed(() => {
  if (!station.value) return []
  const { kana, kanaName } = station.value
  return Array.from(kanaMode.value ? kanaName.replaceAll('・', '') : kana)
})
let deck = []

watch([language, enabled, disabled, splashEnabled], () => {
  document.documentElement.lang = language.value
  document.title = copy.value.brand
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      version: 7,
      language: language.value,
      lines: enabled.value,
      disabledStations: [...disabled.value],
      showSplash: splashEnabled.value,
    }))
  } catch {
    // The game still works when browser storage is unavailable.
  }
}, { immediate: true })

function draw() {
  if (deck.length === 0) {
    deck = [...eligible.value]
    for (let index = deck.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1))
      const card = deck[index]
      deck[index] = deck[swap]
      deck[swap] = card
    }
    // Avoid an immediate repeat when a shuffled deck starts over.
    if (deck.length > 1 && deck.at(-1) === station.value) {
      const last = deck.pop()
      deck.unshift(last)
    }
  }
  return deck.pop()
}

function resetClues() {
  showAnswer.value = false
  showLines.value = false
}

function resetGame() {
  deck = []
  history.splice(0)
  position.value = 0
  resetClues()
  if (eligible.value.length) history.push(draw())
}

function next() {
  if (position.value === history.length - 1) history.push(draw())
  position.value++
  resetClues()
}

function previous() {
  if (position.value === 0) return
  position.value--
  resetClues()
}

async function startGame() {
  showSplash.value = false
  await nextTick()
  gameTitle.value?.focus()
}

async function returnToSplash() {
  showSplash.value = true
  await nextTick()
  splashScreen.value?.focusHeading()
}

function applySettings(selectedLines, disabledStations, showAtStartup) {
  splashEnabled.value = showAtStartup
  const sameLines = selectedLines.join() === enabled.value.join()
  const sameStations = disabledStations.size === disabled.value.size &&
    [...disabledStations].every((id) => disabled.value.has(id))
  if (sameLines && sameStations) return
  enabled.value = selectedLines
  disabled.value = disabledStations
  resetGame()
}

resetGame()
</script>

<template>
  <SplashScreen
    v-if="showSplash"
    ref="splashScreen"
    v-model:language="language"
    :copy="copy"
    :hide-splash="!splashEnabled"
    @start="startGame"
    @update:hide-splash="splashEnabled = !$event"
  />
  <header v-else class="header">
    <div class="header-inner">
      <div class="brand">
        <button
          class="brand-mark"
          type="button"
          :aria-label="copy.returnToSplash"
          :title="copy.returnToSplash"
          @click="returnToSplash"
        >
          <House :size="21" aria-hidden="true" />
        </button>
        <span>{{ copy.brand }}</span>
      </div>
      <div class="header-controls">
        <LanguageSelect v-model="language" :label="copy.language" />
        <button class="button settings-button" type="button" :aria-label="copy.settings" @click="settings.open()">
          <Settings :size="18" aria-hidden="true" />
          <span>{{ copy.settings }}</span>
        </button>
      </div>
    </div>
  </header>

  <main v-if="!showSplash" class="game-main">
    <div class="intro">
      <div>
        <h1 ref="gameTitle" tabindex="-1">{{ copy.title }}</h1>
        <p>{{ copy.instructions }}</p>
      </div>
      <div class="rail-map" aria-hidden="true">
        <i class="rail rail-red"></i>
        <i class="rail rail-green"></i>
        <i class="rail rail-gold"></i>
        <i class="map-stop"></i>
        <i class="map-stop"></i>
        <i class="map-stop"></i>
        <i class="map-stop"></i>
        <i class="map-stop"></i>
        <i class="map-stop"></i>
      </div>
    </div>

    <div v-if="station" class="game">
      <section class="station-card" aria-labelledby="clue-title">
        <div class="card-top">
          <h2 id="clue-title"><MapPin :size="17" aria-hidden="true" /> {{ copy.clue }}</h2>
          <span class="kana-count">{{ copy.kanaCount(kana.length) }}</span>
        </div>

        <div class="card-center" aria-live="polite" aria-atomic="true">
          <div class="kana" :lang="kanaMode ? kanaJapanese : 'ja-Hira'" :class="{ 'long-kana': kana.length > 8 }">
            <span
              v-for="(character, index) in kana"
              :key="index"
              class="tile"
              :class="{
                'tile-edge': index === 0 || index === kana.length - 1,
                'tile-hidden': !showAnswer && index !== 0 && index !== kana.length - 1,
              }"
            >
              <template v-if="showAnswer || index === 0 || index === kana.length - 1">{{ character }}</template>
              <span v-else class="visually-hidden" :lang="language">{{ copy.hidden }}</span>
            </span>
          </div>

          <div id="station-answer" v-show="showAnswer" class="answer">
            <p v-if="showAnswer" class="station-name" :lang="kanaMode ? kanaJapanese : 'ja'">
              {{ kanaMode ? station.kanaName : station.name }}
            </p>
            <p v-if="showAnswer && station.signName" class="sign-name" lang="en">{{ station.signName }}</p>
            <p class="romaji">{{ showAnswer ? station.romaji : '' }}</p>
          </div>
        </div>
      </section>

      <div class="game-controls">
        <div class="reveal-controls">
          <button class="button" type="button" aria-controls="station-lines" :aria-expanded="showLines" @click="showLines = !showLines">
            <Route :size="19" aria-hidden="true" />
            {{ showLines ? copy.hideLines : copy.showLines }}
          </button>
          <button class="button button-answer" type="button" aria-controls="station-answer" :aria-expanded="showAnswer" @click="showAnswer = !showAnswer">
            <component :is="showAnswer ? EyeOff : Eye" :size="19" aria-hidden="true" />
            {{ showAnswer ? copy.hideAnswer : copy.showAnswer }}
          </button>
        </div>

        <div
          id="station-lines"
          v-show="showLines"
          class="station-lines"
          role="region"
          :aria-label="copy.chooseLines"
          aria-live="polite"
          tabindex="0"
        >
          <ul v-if="showLines">
            <li v-for="id in station.routes" :key="id">
              <LineLabel :line="lines[id]" :copy="copy" :language="language" />
            </li>
          </ul>
        </div>

        <div class="card-navigation">
          <button class="button previous" type="button" :disabled="position === 0" @click="previous">
            <ArrowLeft :size="19" aria-hidden="true" />
            {{ copy.previous }}
          </button>
          <span class="line-count"><i aria-hidden="true"></i>{{ copy.lineCount(enabled.length) }}</span>
          <button class="button button-primary next" type="button" @click="next">
            {{ copy.next }}
            <ArrowRight :size="19" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <section v-else class="station-card empty">
      <Route :size="28" aria-hidden="true" />
      <h2>{{ enabled.length ? copy.noStations : copy.empty }}</h2>
      <p>{{ enabled.length ? copy.noStationsHelp : copy.emptyHelp }}</p>
      <button class="button button-primary" type="button" @click="settings.open(enabled.length ? 'stations' : 'lines')">
        {{ copy.settings }}
      </button>
    </section>
  </main>

  <SettingsDialog
    v-if="!showSplash"
    ref="settings"
    :copy="copy"
    :language="language"
    :enabled="enabled"
    :disabled="disabled"
    :show-splash="splashEnabled"
    @apply="applySettings"
  />
</template>
