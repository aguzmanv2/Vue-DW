<script setup>
import { computed, ref } from 'vue'
import { useElementVisibility } from '@vueuse/core'

const props = defineProps({
  text: {
    type: String,
    required: true,
  },
  className: {
    type: String,
    default: '',
  },
})

const root = ref(null)
const isVisible = useElementVisibility(root)

const words = computed(() => props.text.split(' '))

const isHighlighted = (word) => /mindloop|inspir|leer|escribir|seren|intenci/i.test(word)
</script>

<template>
  <div ref="root" class="mission-words-wrap" :class="className">
    <p class="mission-words" :aria-label="text">
      <span
        v-for="(word, index) in words"
        :key="`${word}-${index}`"
        class="mission-word"
        :class="{ 'is-highlight': isHighlighted(word), 'is-visible': isVisible }"
        :style="{ transitionDelay: `${index * 85}ms` }"
      >
        {{ word }}
      </span>
    </p>
  </div>
</template>
