<script setup>
import { ArrowRight, Pause, Play } from '@lucide/vue'
import { computed, ref, watchPostEffect } from 'vue'
import landscape from './assets/splash-landscape.webp'
import LanguageSelect from './LanguageSelect.vue'
import { gameLines, lines } from './stations.js'
import { drawTrain, trainLayout, trainModels } from './splash-trains.js'

defineProps({
  copy: { type: Object, required: true },
  hideSplash: { type: Boolean, required: true },
})
const emit = defineEmits(['start', 'update:hideSplash'])
const language = defineModel('language', { type: String, required: true })

const heading = ref(null)
const trainStrip = ref(null)
const pass = ref(0)
const paused = ref(false)
let remainingLines = []

function drawLine(previous) {
  if (!remainingLines.length) remainingLines = [...gameLines]
  const choices = remainingLines.length > 1 ? remainingLines.filter((id) => id !== previous) : remainingLines
  const selected = choices[Math.floor(Math.random() * choices.length)]
  remainingLines.splice(remainingLines.indexOf(selected), 1)
  return selected
}

const lineId = ref(drawLine())
const line = computed(() => lines[lineId.value])
const train = computed(() => trainModels[line.value.id])
const layout = computed(() => trainLayout(train.value))

function nextTrain() {
  lineId.value = drawLine(lineId.value)
  pass.value++
}

watchPostEffect((onCleanup) => {
  const strip = trainStrip.value
  if (!strip) return
  const formation = layout.value
  const reverse = pass.value % 2 === 1
  let previousHeight
  let previousRatio
  function paint() {
    const { height } = strip.getBoundingClientRect()
    const ratio = window.devicePixelRatio
    if (!height || (height === previousHeight && ratio === previousRatio)) return
    drawTrain(strip, formation, reverse, height, ratio)
    previousHeight = height
    previousRatio = ratio
  }
  paint()
  const observer = new ResizeObserver(paint)
  observer.observe(strip, { box: 'device-pixel-content-box' })
  window.addEventListener('resize', paint)
  onCleanup(() => {
    observer.disconnect()
    window.removeEventListener('resize', paint)
  })
})

defineExpose({ focusHeading: () => heading.value?.focus() })
</script>

<template>
  <main class="splash">
    <div class="splash-intro">
      <div class="splash-heading">
        <h1 ref="heading" lang="ja" tabindex="-1">駅名</h1>
        <p class="splash-subtitle" lang="en">Station names</p>
        <p class="splash-byline" lang="en">by Johan Lindqvist</p>
      </div>
      <div class="splash-actions">
        <LanguageSelect v-model="language" :label="copy.language" />
        <button class="button button-primary splash-start" type="button" @click="emit('start')">
          {{ copy.start }}
          <ArrowRight :size="19" aria-hidden="true" />
        </button>
        <label class="splash-preference">
          <input
            type="checkbox"
            :checked="hideSplash"
            @change="emit('update:hideSplash', $event.target.checked)"
          />
          {{ copy.hideSplash }}
        </label>
      </div>
    </div>

    <div class="splash-scene">
      <img class="splash-landscape" :src="landscape" alt="" />
      <div
        :key="pass"
        class="splash-train"
        :class="{ 'first-pass': pass === 0, 'reverse-pass': pass % 2, 'train-paused': paused }"
        :style="{ '--cars': train?.cars ?? 4 }"
        aria-hidden="true"
        @animationend.self="nextTrain"
      >
        <div ref="trainStrip" class="train-cars" :style="{ aspectRatio: layout.width + ' / ' + layout.height }">
          <canvas
            v-for="car in layout.cars"
            :key="car.x"
            :style="{ left: car.x / layout.width * 100 + '%', width: car.width / layout.width * 100 + '%' }"
          ></canvas>
        </div>
      </div>
      <div class="splash-scene-controls">
        <div class="splash-line">
          <span class="line-badge" :style="{ '--line-color': line.color }">{{ line.badge }}</span>
          <span>
            <span class="line-name">{{ copy.line(line) }}</span>
            <small v-if="train">{{ train.model }}</small>
          </span>
        </div>
        <button
          class="button splash-motion"
          type="button"
          :aria-label="paused ? copy.resumeTrains : copy.pauseTrains"
          @click="paused = !paused"
        >
          <component :is="paused ? Play : Pause" :size="18" aria-hidden="true" />
        </button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.splash {
  width: 100%;
  min-height: 100svh;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template: auto minmax(225px, 1fr) / minmax(0, 1fr);
  gap: 0;
  background: #faf6eb;
}

.splash-intro {
  width: min(calc(100% - 48px), 1040px);
  margin-inline: auto;
  padding-block: clamp(26px, 5vh, 55px) clamp(25px, 4.5vh, 46px);
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
}

.splash-heading h1 {
  color: #263d35;
  font: 700 clamp(4.1rem, 9vw, 8rem)/1 'Yu Mincho', 'Hiragino Mincho ProN', 'Noto Serif CJK JP', serif;
  letter-spacing: .075em;
}

.splash-subtitle {
  margin-top: 8px;
  color: #263d35;
  font: 530 clamp(1.55rem, 3.7vw, 2.7rem)/1.1 Fraunces, Georgia, serif;
  letter-spacing: -.03em;
}

.splash-byline {
  margin-top: 9px;
  color: #555c51;
  font-size: .98rem;
}

.splash-actions {
  display: grid;
  min-width: min(100%, 205px);
  gap: 4px;
}

.splash-actions .language-control { margin-bottom: 4px; }

.splash-start {
  min-height: 54px;
  gap: 11px;
  font-size: 1.06rem;
}

.splash-preference {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding-inline: 4px;
  color: #49554b;
  font-size: .92rem;
  cursor: pointer;
}

.splash-preference input {
  width: 18px;
  height: 18px;
  margin: 0;
  flex: none;
  accent-color: var(--accent);
  cursor: pointer;
}

.splash-scene {
  /* The 3:2 artwork covers the scene. Its rail sits 71.5% down the image. */
  --rail-level: 71.5%;
  --landscape-height: max(100cqh, 100cqw * 2 / 3);
  --train-height: calc(var(--landscape-height) * .38);
  position: relative;
  container-type: size;
  overflow: hidden;
  isolation: isolate;
  background: #afbd82;
  border-top: 1px solid #bfbca3;
}

.splash-landscape {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* Anchoring the crop at the rail keeps it at the same scene percentage. */
  object-position: 50% var(--rail-level);
}

.splash-train {
  position: absolute;
  /* The wheels end at row 94 of the 96-unit train drawing. */
  bottom: calc(100% - var(--rail-level) - var(--train-height) / 48);
  left: 0;
  animation: train-east calc(4s + var(--cars) * .9s) linear both;
}

.train-cars {
  position: relative;
  height: var(--train-height);
}

.train-cars canvas {
  position: absolute;
  top: 0;
  height: 100%;
}

.reverse-pass .train-cars { transform: scaleX(-1); }

.splash-train.first-pass { animation-delay: -.75s; }
.splash-train.reverse-pass { animation-name: train-west; }
.splash-train.train-paused { animation-play-state: paused; }

@keyframes train-east {
  from { transform: translateX(-100%); }
  to { transform: translateX(100vw); }
}

@keyframes train-west {
  from { transform: translateX(100vw); }
  to { transform: translateX(-100%); }
}

.splash-scene-controls {
  position: absolute;
  inset: auto clamp(14px, 3vw, 34px) clamp(12px, 3vh, 24px);
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 8px;
}

.splash-line {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  padding: 7px 11px 7px 8px;
  border: 1px solid #d7d4c3;
  border-radius: 10px;
  background: #fffcf0;
  box-shadow: var(--shadow);
}

.splash-line small { display: block; margin-top: 2px; color: var(--muted); font-size: .75rem; }
.splash-motion { min-width: 44px; min-height: 44px; padding: 0; box-shadow: var(--shadow); }

@media (orientation: portrait) and (max-width: 650px) {
  .splash-intro { align-items: center; text-align: center; flex-direction: column; gap: 17px; width: min(100% - 28px, 410px); }
  .splash-preference { justify-content: center; }
}

@media (max-width: 650px) {
  .splash-train { animation-duration: calc(2.6s + var(--cars) * .8s); }
}

@media (orientation: landscape) and (max-height: 510px) {
  .splash { grid-template-rows: auto minmax(170px, 1fr); }
  .splash-intro { padding-block: 15px; }
  .splash-heading h1 { font-size: clamp(3rem, 8vw, 4.5rem); }
  .splash-subtitle { font-size: clamp(1.35rem, 4vw, 1.88rem); margin-top: 4px; }
  .splash-byline { margin-top: 5px; font-size: .89rem; }
  .splash-start { min-height: 45px; }
}

@media (prefers-reduced-motion: reduce) {
  .splash-train { animation: none; left: 50%; transform: translateX(-50%); }
  .splash-motion { display: none; }
}
</style>
