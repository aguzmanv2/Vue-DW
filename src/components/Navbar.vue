<script setup>
import { computed, ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import LogoMark from './LogoMark.vue'
import SocialButtons from './SocialButtons.vue'

const isMobileOpen = ref(false)
const mobileLabel = computed(() => (isMobileOpen.value ? 'Cerrar menú' : 'Abrir menú'))

const navItems = [
  { label: 'Inicio', href: '#home' },
  { label: 'Cómo funciona', href: '#how-it-works' },
  { label: 'Filosofía', href: '#philosophy' },
  { label: 'Casos de uso', href: '#use-cases' },
]
</script>

<template>
  <header class="nav-shell">
    <div class="site-container">
      <div class="nav-inner">
        <a class="nav-brand" href="#home" aria-label="Ir al inicio de Mindloop">
          <LogoMark />
          <span class="brand-name">Mindloop</span>
        </a>

        <nav class="nav-menu" aria-label="Navegación principal">
          <template v-for="(item, index) in navItems" :key="item.label">
            <a class="nav-link" :href="item.href">{{ item.label }}</a>
            <span v-if="index < navItems.length - 1" class="dot-separator" aria-hidden="true" />
          </template>
        </nav>

        <div class="nav-social">
          <SocialButtons />
        </div>

        <button
          class="button button--ghost liquid-glass nav-mobile-toggle"
          type="button"
          :aria-expanded="isMobileOpen"
          aria-controls="mobile-menu"
          :aria-label="mobileLabel"
          @click="isMobileOpen = !isMobileOpen"
        >
          <X v-if="isMobileOpen" :size="18" />
          <Menu v-else :size="18" />
        </button>
      </div>

      <div v-if="isMobileOpen" id="mobile-menu" class="mobile-panel glass-card">
        <nav aria-label="Navegación móvil">
          <a v-for="item in navItems" :key="item.label" :href="item.href" @click="isMobileOpen = false">
            {{ item.label }}
          </a>
        </nav>
        <SocialButtons compact />
      </div>
    </div>
  </header>
</template>
