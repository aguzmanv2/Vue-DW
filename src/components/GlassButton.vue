<script setup>
defineOptions({
  inheritAttrs: false,
})

defineProps({
  as: {
    type: String,
    default: 'button',
  },
  className: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <component :is="as" class="button liquid-glass" :class="className" v-bind="$attrs">
    <slot />
  </component>
</template>
