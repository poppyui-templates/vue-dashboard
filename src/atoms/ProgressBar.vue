<script setup lang="ts">
import { computed } from 'vue'
import type { ProgressTone } from '../types'
import './ProgressBar.css'

const props = withDefaults(
  defineProps<{
    value?: number
    max?: number
    label: string
    tone?: ProgressTone
  }>(),
  {
    value: 0,
    max: 100,
    tone: 'primary',
  },
)

const toneClass = computed(() =>
  props.tone === 'primary' ? 'progress' : `progress progress-${props.tone}`,
)
</script>

<template>
  <span class="progress-host">
    <progress :class="toneClass" :value="value" :max="max" :aria-label="label" />
  </span>
</template>
