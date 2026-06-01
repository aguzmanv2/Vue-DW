<script setup>
import { Instagram, Linkedin, Twitter } from 'lucide-vue-next'

defineProps({
  compact: {
    type: Boolean,
    default: false,
  },
})

const socialLinks = [
  { label: 'Instagram', icon: Instagram, href: '#' },
  { label: 'LinkedIn', icon: Linkedin, href: '#' },
  { label: 'X', icon: Twitter, href: '#' },
]
</script>

<template>
  <div class="social-row" aria-label="Redes sociales">
    <a
      v-for="social in socialLinks"
      :key="social.label"
      :href="social.href"
      class="social-button liquid-glass"
      :class="{ compact }"
      :aria-label="social.label"
    >
      <component :is="social.icon" :size="16" />
    </a>
  </div>
</template>
