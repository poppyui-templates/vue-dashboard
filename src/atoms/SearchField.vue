<script setup lang="ts">
import { ref } from 'vue'
import Icon from './Icon.vue'
import './SearchField.css'

withDefaults(
  defineProps<{
    placeholder?: string
    label?: string
  }>(),
  {
    placeholder: 'Search here',
    label: 'Search',
  },
)

const value = ref('')
</script>

<template>
  <div class="search-host">
    <label class="input input-sm search-field">
      <Icon name="search" size="sm" />
      <input
        v-model="value"
        type="search"
        :placeholder="placeholder"
        :aria-label="label"
      />
    </label>
  </div>
</template>
