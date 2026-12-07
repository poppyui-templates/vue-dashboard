<script setup lang="ts">
import ProgressBar from '../atoms/ProgressBar.vue'
import UserAvatar from '../atoms/UserAvatar.vue'
import type { ProjectRow } from '../types'
import './ProjectsTable.css'

withDefaults(
  defineProps<{
    title?: string
    caption?: string
    rows: ProjectRow[]
  }>(),
  {
    title: 'Projects',
    caption: '30 done this month',
  },
)
</script>

<template>
  <article class="card projects">
    <div class="card-body projects__header">
      <div>
        <h2 class="card-title">{{ title }}</h2>
        <p class="projects__caption">
          <span class="badge badge-success">{{ caption }}</span>
        </p>
      </div>
    </div>

    <div class="table-wrap" role="region" aria-label="Projects" tabindex="0">
      <table class="table table-hover projects__table">
        <thead>
          <tr>
            <th scope="col">Companies</th>
            <th scope="col">Members</th>
            <th scope="col">Budget</th>
            <th scope="col">Completion</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.company">
            <td>
              <div class="projects__company">
                <span class="projects__logo" :data-tone="row.logoTone" aria-hidden="true">{{ row.logo }}</span>
                <span>{{ row.company }}</span>
              </div>
            </td>
            <td>
              <div class="avatar-group" role="group" :aria-label="`${row.company} members`">
                <UserAvatar
                  v-for="member in row.members"
                  :key="member.label"
                  :initials="member.initials"
                  :label="member.label"
                  size="sm"
                />
              </div>
            </td>
            <td>{{ row.budget }}</td>
            <td>
              <div class="projects__completion">
                <span>{{ row.completion }}%</span>
                <ProgressBar
                  :value="row.completion"
                  :tone="row.progressTone"
                  :label="`${row.company} completion ${row.completion}%`"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </article>
</template>
