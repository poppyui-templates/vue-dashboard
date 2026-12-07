<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import Icon from '../atoms/Icon.vue'
import ChartCard from '../components/ChartCard.vue'
import OrdersOverview from '../components/OrdersOverview.vue'
import ProjectsTable from '../components/ProjectsTable.vue'
import Sidenav from '../components/Sidenav.vue'
import StatCard from '../components/StatCard.vue'
import Topbar from '../components/Topbar.vue'
import { accountItems, navItems, orders, projects, stats } from '../data'
import './Dashboard.css'

const mobileNavOpen = ref(false)
const topbar = ref<InstanceType<typeof Topbar> | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)

function openMobileNav() {
  mobileNavOpen.value = true
}

function closeMobileNav() {
  mobileNavOpen.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMobileNav()
}

watch(
  mobileNavOpen,
  (open, wasOpen) => {
    if (open) {
      document.addEventListener('keydown', onKeydown)
      closeButton.value?.focus()
      return
    }

    document.removeEventListener('keydown', onKeydown)
    if (wasOpen) topbar.value?.focusMenuButton()
  },
  { flush: 'post' },
)

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="app-shell dashboard">
    <Sidenav
      class="dashboard__sidenav"
      brand="PoppyUI Dashboard"
      :items="navItems"
      :account-items="accountItems"
    />

    <div class="dashboard__main">
      <Topbar ref="topbar" title="Dashboard" @menu-toggle="openMobileNav" />

      <main class="dashboard__content">
        <section class="dashboard__stats" aria-label="Key metrics">
          <StatCard
            v-for="stat in stats"
            :key="stat.title"
            :title="stat.title"
            :value="stat.value"
            :hint="stat.hint"
            :icon="stat.iconName"
            :tone="stat.tone"
          />
        </section>

        <section class="dashboard__charts" aria-label="Charts">
          <ChartCard
            title="Website Views"
            subtitle="Last Campaign Performance"
            footer="campaign sent 2 days ago"
            updated="updated 4 min ago"
            kind="bar"
            tone="primary"
            :labels="['M', 'T', 'W', 'T', 'F', 'S', 'S']"
            :values="[50, 20, 10, 22, 50, 10, 40]"
          />
          <ChartCard
            title="Daily Sales"
            subtitle="(+15%) increase in today sales."
            footer="updated 4 min ago"
            updated="updated 4 min ago"
            kind="line"
            tone="success"
            :labels="['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']"
            :values="[50, 40, 300, 220, 500, 250, 400, 230, 500]"
          />
          <ChartCard
            title="Completed Tasks"
            subtitle="Last Campaign Performance"
            footer="just updated"
            updated="updated 4 min ago"
            kind="line"
            tone="neutral"
            :labels="['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']"
            :values="[50, 40, 300, 220, 500, 250, 400, 230, 500]"
          />
        </section>

        <section class="dashboard__lower" aria-label="Projects and orders">
          <ProjectsTable :rows="projects" />
          <OrdersOverview :events="orders" />
        </section>
      </main>
    </div>
  </div>

  <div v-if="mobileNavOpen" class="dashboard__scrim" @click="closeMobileNav">
    <div
      class="dashboard__sheet"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation"
      @click.stop
    >
      <div class="dashboard__sheet-head" data-theme="dark">
        <strong>Menu</strong>
        <button
          ref="closeButton"
          type="button"
          class="btn btn-ghost btn-sm"
          aria-label="Close navigation"
          @click="closeMobileNav"
        >
          <Icon name="x" size="sm" />
        </button>
      </div>
      <Sidenav
        brand="PoppyUI Dashboard"
        :items="navItems"
        :account-items="accountItems"
        overlay
      />
    </div>
  </div>
</template>
