<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from '../atoms/Icon.vue'
import type { NavItem } from '../types'
import './Sidenav.css'

const props = withDefaults(
  defineProps<{
    brand?: string
    items: NavItem[]
    accountItems?: NavItem[]
    overlay?: boolean
  }>(),
  {
    brand: 'PoppyUI Dashboard',
    accountItems: () => [],
    overlay: false,
  },
)

const groups = computed(() => {
  const sections: { title: string; items: NavItem[] }[] = [{ title: '', items: props.items }]
  if (props.accountItems.length > 0) {
    sections.push({ title: 'Account pages', items: props.accountItems })
  }
  return sections
})
</script>

<template>
  <div class="sidenav-host" :class="{ 'is-overlay': overlay }">
    <aside class="sidenav" data-theme="dark" aria-label="Main navigation">
      <div class="sidenav__brand">
        <span class="sidenav__mark" aria-hidden="true">
          <Icon name="sparkles" size="sm" />
        </span>
        <span class="sidenav__title">{{ brand }}</span>
      </div>

      <nav class="sidenav__nav">
        <template v-for="group in groups" :key="group.title || 'main'">
          <p v-if="group.title" class="menu-title sidenav__section">{{ group.title }}</p>
          <ul class="menu">
            <li v-for="item in group.items" :key="item.path">
              <RouterLink v-slot="{ href, navigate, isExactActive }" :to="item.path" custom>
                <a
                  :href="href"
                  :class="{ active: isExactActive }"
                  :aria-current="isExactActive ? 'page' : undefined"
                  @click="navigate"
                >
                  <Icon :name="item.icon" size="sm" />
                  {{ item.label }}
                </a>
              </RouterLink>
            </li>
          </ul>
        </template>
      </nav>

      <div class="sidenav__footer">
        <a
          class="btn sidenav__cta btn-block"
          href="https://poppyui.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore PoppyUI
        </a>
      </div>
    </aside>
  </div>
</template>
