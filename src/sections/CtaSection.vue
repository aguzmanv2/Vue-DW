<script setup>
import { ArrowRight, PenLine } from 'lucide-vue-next'
import BackgroundVideo from '../components/BackgroundVideo.vue'
import FadeIn from '../components/FadeIn.vue'
import GlassButton from '../components/GlassButton.vue'

const ctaVideo = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8'
</script>

<template>
  <section class="section section--cta" id="contact" aria-labelledby="cta-title">
    <div class="cta-layout">
      <FadeIn className="cta-video-wrap glass-card video-shell video-shell--cta">
        <BackgroundVideo className="cta-video" :src="ctaVideo" />
        <div class="cta-overlay" />
        <div class="cta-content cta-content-inner">
          <div class="site-container cta-copy-shell">
            <div class="cta-copy-inner">
              <p class="section-kicker">Únete al flujo</p>
              <h2 id="cta-title" class="section-title">
                Suscríbete ahora o empieza a escribir con una plataforma que no estorba.
              </h2>
              <p class="section-subtitle">
                Lee, publica y distribuye con una experiencia de producto que se siente enfocada desde el primer scroll.
              </p>
              <div class="cta-button-stack">
                <GlassButton as="a" href="#home" className="button--primary">
                  Suscribirme ahora
                  <ArrowRight :size="16" />
                </GlassButton>
                <GlassButton as="a" href="#use-cases" className="button--secondary">
                  Empezar a escribir
                  <PenLine :size="16" />
                </GlassButton>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
</template>
