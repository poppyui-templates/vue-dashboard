<script setup lang="ts">
import { computed } from 'vue'

type AvatarSize = 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    initials?: string
    label: string
    src?: string | null
    size?: AvatarSize
    online?: boolean
  }>(),
  {
    initials: '??',
    src: null,
    size: 'md',
    online: false,
  },
)

const avatarClass = computed(() =>
  ['avatar', props.size === 'md' ? '' : `avatar-${props.size}`, props.online ? 'avatar-online' : '']
    .filter(Boolean)
    .join(' '),
)
</script>

<template>
  <img v-if="src" :class="avatarClass" :src="src" :alt="label" />
  <span v-else :class="avatarClass" role="img" :aria-label="label">{{ initials }}</span>
</template>
