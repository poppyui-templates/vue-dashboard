<script setup lang="ts">
import './Icon.css'

type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

const props = withDefaults(
  defineProps<{
    name: string
    size?: IconSize
  }>(),
  { size: 'md' },
)
</script>

<template>
  <span class="icon-host">
    <span :class="`icon icon-${props.name} icon-${props.size}`" aria-hidden="true" />
  </span>
</template>
