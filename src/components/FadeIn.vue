<script setup>
defineOptions({
  inheritAttrs: false,
})

defineProps({
  delay: {
    type: Number,
    default: 0,
  },
  className: {
    type: String,
    default: '',
  },
  as: {
    type: String,
    default: 'div',
  },
})
</script>

<template>
  <component
    :is="as"
    v-motion
    class="fade-in"
    :class="className"
    :initial="{ opacity: 0, y: 20 }"
    :visibleOnce="{
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay, ease: 'easeOut' },
    }"
    v-bind="$attrs"
  >
    <slot />
  </component>
</template>
