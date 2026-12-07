<script setup lang="ts">
import { computed } from 'vue'
import Icon from '../atoms/Icon.vue'
import type { ChartKind, ChartTone } from '../types'
import './ChartCard.css'

const props = withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    footer?: string
    updated?: string
    kind?: ChartKind
    tone?: ChartTone
    labels: string[]
    values: number[]
  }>(),
  {
    subtitle: '',
    footer: '',
    updated: '',
    kind: 'bar',
    tone: 'primary',
  },
)

const max = computed(() => Math.max(...props.values, 1))

const bars = computed(() =>
  props.values.map((value, index) => ({
    label: props.labels[index] ?? '',
    value,
    height: `${Math.round((value / max.value) * 100)}%`,
  })),
)

const linePoints = computed(() => {
  const values = props.values
  if (!values.length) return ''
  const step = values.length === 1 ? 0 : 100 / (values.length - 1)
  return values
    .map((value, index) => {
      const x = index * step
      const y = 100 - (value / max.value) * 86 - 7
      return `${x},${y}`
    })
    .join(' ')
})

const areaPoints = computed(() => {
  if (!props.values.length) return ''
  return `0,100 ${linePoints.value} 100,100`
})
</script>

<template>
  <article class="card chart-card" :data-tone="tone">
    <div class="chart-card__panel" aria-hidden="true">
      <div v-if="kind === 'bar'" class="chart-card__bars">
        <div v-for="(bar, index) in bars" :key="`${bar.label}-${index}`" class="chart-card__bar-col">
          <span class="chart-card__bar" :style="{ blockSize: bar.height }" />
          <span class="chart-card__tick">{{ bar.label }}</span>
        </div>
      </div>
      <template v-else>
        <svg class="chart-card__svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon :points="areaPoints" class="chart-card__area" />
          <polyline :points="linePoints" class="chart-card__line" />
        </svg>
        <div class="chart-card__axis">
          <span v-for="(label, index) in labels" :key="`${label}-${index}`">{{ label }}</span>
        </div>
      </template>
    </div>

    <div class="card-body chart-card__body">
      <h2 class="card-title">{{ title }}</h2>
      <p v-if="subtitle" class="chart-card__subtitle">{{ subtitle }}</p>
      <div class="chart-card__meta">
        <span v-if="footer">{{ footer }}</span>
        <span v-if="updated" class="chart-card__updated">
          <Icon name="clock" size="md" />
          {{ updated }}
        </span>
      </div>
    </div>
  </article>
</template>
