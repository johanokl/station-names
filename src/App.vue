<script setup>
import { ArrowLeft, ArrowRight, Eye, EyeOff, House, MapPin, Route, Settings } from '@lucide/vue'
import { computed, nextTick, ref, shallowReactive, watch } from 'vue'
import LanguageSelect from './LanguageSelect.vue'
import SettingsDialog from './SettingsDialog.vue'
import SplashScreen from './SplashScreen.vue'
import StationLines from './StationLines.vue'
import StationReading from './StationReading.vue'
import {
  gameLines, gameLinesV2, gameLinesV3, gameLinesV4, gameLinesV5, gameLinesV6,
  originalGameLines, playableStations, preKobeGameLines, stations,
} from './stations.js'
import { languages, strings } from './strings.js'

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
const matchStations = ref(saved?.matchStations !== false)
const showSplash = ref(splashEnabled.value)
const copy = computed(() => strings[language.value])
const eligible = computed(() => playableStations(enabled.value, disabled.value))
const cards = computed(() => {
  if (!matchStations.value) return eligible.value.map((station) => [station])

  const groups = new Map()
  for (const station of eligible.value) {
    const key = station.kana[0] + station.kana.at(-1)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(station)
  }
  return [...groups.values()]
})

const settings = ref(null)
const gameTitle = ref(null)
const clueFrame = ref(null)
const clueContent = ref(null)
const clueSize = ref({ width: 0, height: 0 })
const clueScale = ref(1)
const splashScreen = ref(null)
const history = shallowReactive([])
const position = ref(0)
const showAnswer = ref(false)
const showLines = ref(false)
const card = computed(() => history[position.value])
const station = computed(() => card.value?.[0])
const multipleMatches = computed(() => card.value?.length > 1)
const singleAnswerColumn = computed(() =>
  clueSize.value.width >= 280 && clueSize.value.height >= (card.value?.length ?? 0) * 36,
)
const stackedAnswers = computed(() =>
  singleAnswerColumn.value && clueSize.value.height >= (card.value?.length ?? 0) * 135,
)
const kanaLengths = computed(() => {
  const lengths = [...new Set(card.value.map(({ kana }) => kana.length))].sort((a, b) => a - b)
  return new Intl.ListFormat(language.value, { type: 'disjunction' }).format(lengths.map(String))
})
let deck = []

watch([clueFrame, clueContent], ([frame, content], _, onCleanup) => {
  if (!frame || !content) return
  const fit = () => {
    const { paddingTop, paddingRight, paddingBottom, paddingLeft } = getComputedStyle(frame)
    const width = frame.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)
    const height = frame.clientHeight - parseFloat(paddingTop) - parseFloat(paddingBottom)
    clueSize.value = { width, height }
    clueScale.value = content.offsetHeight ? Math.min(1, Math.max(0, height) / content.offsetHeight) : 1
  }
  const observer = new ResizeObserver(fit)
  observer.observe(frame)
  observer.observe(content)
  fit()
  onCleanup(() => observer.disconnect())
}, { flush: 'post' })

watch([language, enabled, disabled, splashEnabled, matchStations], () => {
  document.documentElement.lang = language.value
  document.title = copy.value.brand
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      version: 7,
      language: language.value,
      lines: enabled.value,
      disabledStations: [...disabled.value],
      showSplash: splashEnabled.value,
      matchStations: matchStations.value,
    }))
  } catch {
    // The game still works when browser storage is unavailable.
  }
}, { immediate: true })

function draw() {
  if (deck.length === 0) {
    deck = [...cards.value]
    for (let index = deck.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1))
      const card = deck[index]
      deck[index] = deck[swap]
      deck[swap] = card
    }
    // Avoid an immediate repeat when a shuffled deck starts over.
    if (deck.length > 1 && deck.at(-1) === card.value) {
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
  if (cards.value.length) history.push(draw())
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

function applySettings(selectedLines, disabledStations, showAtStartup, groupMatches) {
  splashEnabled.value = showAtStartup
  const sameLines = selectedLines.join() === enabled.value.join()
  const sameStations = disabledStations.size === disabled.value.size &&
    [...disabledStations].every((id) => disabled.value.has(id))
  if (sameLines && sameStations && groupMatches === matchStations.value) return
  enabled.value = selectedLines
  disabled.value = disabledStations
  matchStations.value = groupMatches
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
    :enabled-lines="enabled"
    :hide-splash="!splashEnabled"
    @start="startGame"
    @update:hide-splash="splashEnabled = !$event"
  />
  <header v-else class="header">
    <div class="header-inner">
      <h1 ref="gameTitle" class="game-instructions" tabindex="-1">{{ copy.instructions }}</h1>
      <button
        class="brand-mark"
        type="button"
        :aria-label="copy.returnToSplash"
        :title="copy.returnToSplash"
        @click="returnToSplash"
      >
        <House :size="21" aria-hidden="true" />
      </button>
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
    <div v-if="station" class="game" :class="{ 'game-showing-lines': showLines }">
      <section class="station-card" aria-labelledby="clue-title">
        <div class="card-top">
          <h2 id="clue-title"><MapPin :size="17" aria-hidden="true" /> {{ copy.clue }}</h2>
          <span class="kana-count">
            {{ multipleMatches ? copy.matchCount(card.length) : copy.kanaCount(station.kana.length) }}
          </span>
        </div>

        <div
          id="station-answer"
          ref="clueFrame"
          class="card-center"
          role="region"
          :aria-label="copy.clue"
          aria-live="polite"
          aria-atomic="true"
        >
          <div ref="clueContent" class="clue-content" :style="{ scale: clueScale }">
            <ol
              v-if="multipleMatches && showAnswer"
              class="match-answers"
              :class="{ 'match-answers-list': singleAnswerColumn, 'match-answers-stacked': stackedAnswers }"
              role="list"
              :style="{ '--match-rows': singleAnswerColumn ? card.length : Math.ceil(card.length / 2) }"
            >
              <li v-for="(match, index) in card" :key="match.id">
                <span class="match-number" aria-hidden="true">{{ index + 1 }}</span>
                <StationReading :station="match" :language="language" :hidden-label="copy.hidden" revealed />
              </li>
            </ol>
            <template v-else-if="multipleMatches">
              <div class="kana" lang="ja-Hira" style="--tile-columns: 3">
                <span class="tile tile-edge">{{ station.kana[0] }}</span>
                <span class="tile tile-hidden tile-variable">
                  <span aria-hidden="true">…</span>
                  <span class="visually-hidden" :lang="language">{{ copy.hidden }}</span>
                </span>
                <span class="tile tile-edge">{{ station.kana.at(-1) }}</span>
              </div>
              <p class="kana-count match-lengths">{{ copy.kanaCount(kanaLengths) }}</p>
            </template>
            <StationReading
              v-else
              :station="station"
              :language="language"
              :hidden-label="copy.hidden"
              :revealed="showAnswer"
            />
          </div>
        </div>

      </section>

      <div class="reveal-controls">
        <button
          class="button"
          type="button"
          aria-controls="station-lines"
          :aria-expanded="showLines"
          @click="showLines = !showLines"
        >
          <Route :size="19" aria-hidden="true" />
          {{ showLines ? copy.hideLines : copy.showLines }}
        </button>
        <button
          class="button button-answer"
          type="button"
          aria-controls="station-answer"
          :aria-expanded="showAnswer"
          @click="showAnswer = !showAnswer"
        >
          <component :is="showAnswer ? EyeOff : Eye" :size="19" aria-hidden="true" />
          {{ showAnswer ? copy.hideAnswer(multipleMatches) : copy.showAnswer(multipleMatches) }}
        </button>
      </div>

      <div id="station-lines" v-show="showLines" class="station-lines" role="region" :aria-label="copy.chooseLines">
        <StationLines
          v-if="showLines"
          :matches="card"
          :answers-visible="showAnswer"
          :copy="copy"
          :language="language"
        />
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
    :match-stations="matchStations"
    @apply="applySettings"
  />
</template>
