<script setup>
defineProps({
  kicker: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  subtitle: {
    type: String,
    default: '',
  },
  centered: {
    type: Boolean,
    default: false,
  },
  titleId: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <header class="section-heading" :class="{ 'center-column': centered }">
    <p v-if="$slots.kicker || kicker" class="section-kicker">
      <slot name="kicker">{{ kicker }}</slot>
    </p>
    <h2 :id="titleId || undefined" class="section-title">
      <slot name="title">
        <span v-if="title" v-html="title" />
      </slot>
    </h2>
    <p v-if="$slots.subtitle || subtitle" class="section-subtitle">
      <slot name="subtitle">
        <span v-if="subtitle" v-html="subtitle" />
      </slot>
    </p>
  </header>
</template>
