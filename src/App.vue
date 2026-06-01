<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import HeroSection from './sections/HeroSection.vue'
import SearchChangeSection from './sections/SearchChangeSection.vue'
import MissionSection from './sections/MissionSection.vue'
import SolutionSection from './sections/SolutionSection.vue'
import CtaSection from './sections/CtaSection.vue'
</script>

<template>
  <div class="app-shell">
    <Navbar />
    <main id="home">
      <HeroSection />
      <SearchChangeSection />
      <MissionSection />
      <SolutionSection />
      <CtaSection />
    </main>
    <Footer />
  </div>
</template>
