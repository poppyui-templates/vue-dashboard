<script setup lang="ts">
import { ref } from 'vue'
import Icon from '../atoms/Icon.vue'
import SearchField from '../atoms/SearchField.vue'
import type { Crumb } from '../types'
import './Topbar.css'

withDefaults(
  defineProps<{
    title?: string
    crumbs?: Crumb[]
  }>(),
  {
    title: 'Dashboard',
    crumbs: () => [
      { label: 'Home', href: import.meta.env.BASE_URL },
      { label: 'Dashboard' },
    ],
  },
)

defineEmits<{
  menuToggle: []
}>()

const menuButton = ref<HTMLButtonElement | null>(null)

function focusMenuButton() {
  menuButton.value?.focus()
}

defineExpose({ focusMenuButton })
</script>

<template>
  <header class="topbar">
    <div class="topbar__lead">
      <button
        ref="menuButton"
        type="button"
        class="btn btn-ghost btn-sm topbar__menu"
        aria-label="Open navigation"
        @click="$emit('menuToggle')"
      >
        <Icon name="menu" size="sm" />
      </button>

      <div class="topbar__titles">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li
              v-for="(crumb, index) in crumbs"
              :key="crumb.label"
              :aria-current="index === crumbs.length - 1 ? 'page' : undefined"
            >
              <a v-if="index !== crumbs.length - 1 && crumb.href" :href="crumb.href">
                <Icon v-if="index === 0" name="home" size="xs" />
                {{ crumb.label }}
              </a>
              <template v-else>{{ crumb.label }}</template>
            </li>
          </ol>
        </nav>
        <h1 class="topbar__heading">{{ title }}</h1>
      </div>
    </div>

    <div class="topbar__actions">
      <SearchField class="topbar__search" />

      <button type="button" class="btn btn-ghost btn-sm" aria-label="Account">
        <Icon name="circle-user" size="sm" />
      </button>
      <button type="button" class="btn btn-ghost btn-sm" aria-label="Settings">
        <Icon name="settings" size="sm" />
      </button>
      <button type="button" class="btn btn-ghost btn-sm" aria-label="Notifications">
        <Icon name="bell" size="sm" />
      </button>
    </div>
  </header>
</template>
