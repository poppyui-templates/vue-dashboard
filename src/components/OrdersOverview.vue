<script setup lang="ts">
import Icon from '../atoms/Icon.vue'
import type { OrderEvent } from '../types'
import './OrdersOverview.css'

withDefaults(
  defineProps<{
    title?: string
    caption?: string
    events: OrderEvent[]
  }>(),
  {
    title: 'Orders overview',
    caption: '24% this month',
  },
)
</script>

<template>
  <article class="card orders">
    <div class="card-body">
      <div class="orders__header">
        <h2 class="card-title">{{ title }}</h2>
        <p class="orders__caption">
          <span class="badge badge-success">{{ caption }}</span>
        </p>
      </div>

      <ul class="timeline timeline-vertical timeline-compact timeline-snap-icon orders__timeline">
        <li v-for="event in events" :key="`${event.title}-${event.time}`">
          <div class="timeline-middle">
            <span class="orders__marker" :data-tone="event.tone" aria-hidden="true">
              <Icon :name="event.icon" size="sm" />
            </span>
          </div>
          <div class="timeline-end">
            <p class="orders__event-title">{{ event.title }}</p>
            <p class="orders__event-time">{{ event.time }}</p>
          </div>
        </li>
      </ul>
    </div>
  </article>
</template>
