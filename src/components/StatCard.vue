<script setup lang="ts">
import { computed } from 'vue'
import Icon from '../atoms/Icon.vue'
import type { StatTone } from '../types'
import './StatCard.css'

const props = withDefaults(
  defineProps<{
    title: string
    value: string
    hint?: string
    icon: string
    tone?: StatTone
  }>(),
  {
    hint: '',
    tone: 'primary',
  },
)

const hintClass = computed(() =>
  [
    'stat-desc',
    props.hint.startsWith('+') ? 'stat-desc--up' : '',
    props.hint.startsWith('-') ? 'stat-desc--down' : '',
  ]
    .filter(Boolean)
    .join(' '),
)
</script>

<template>
  <article class="card stat-card" :data-tone="tone">
    <div class="stat-card__icon" aria-hidden="true">
      <Icon :name="icon" size="xl" />
    </div>
    <div class="card-body stat-card__body">
      <p class="stat-title">{{ title }}</p>
      <p class="stat-value">{{ value }}</p>
      <p v-if="hint" :class="hintClass">{{ hint }}</p>
    </div>
  </article>
</template>
