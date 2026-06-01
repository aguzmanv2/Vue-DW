<script setup>
import { ref } from 'vue'
import { ArrowRight, Sparkles } from 'lucide-vue-next'
import AvatarStack from '../components/AvatarStack.vue'
import BackgroundVideo from '../components/BackgroundVideo.vue'
import FadeIn from '../components/FadeIn.vue'
import GlassButton from '../components/GlassButton.vue'

const heroVideo =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const message = ref({ tone: '', text: '' })

function handleSubmit() {
  const trimmedFirstName = firstName.value.trim()
  const trimmedLastName = lastName.value.trim()
  const trimmedEmail = email.value.trim()

  if (!trimmedFirstName || !trimmedLastName || !trimmedEmail) {
    message.value = { tone: 'error', text: 'Completa nombre, apellido y correo electrónico.' }
    return
  }

  if (trimmedFirstName.length < 2 || trimmedLastName.length < 2) {
    message.value = { tone: 'error', text: 'El nombre y el apellido deben tener al menos 2 caracteres.' }
    return
  }

  if (!emailPattern.test(trimmedEmail)) {
    message.value = { tone: 'error', text: 'El formato del correo parece incompleto. Intenta de nuevo.' }
    return
  }

  message.value = { tone: 'success', text: 'Listo. Bienvenido a la lista de Mindloop.' }
  firstName.value = ''
  lastName.value = ''
  email.value = ''
}
</script>

<template>
  <section class="section section--hero" aria-labelledby="hero-title">
    <div class="site-container hero-layout">
      <div class="hero-copy">
        <FadeIn>
          <span class="eyebrow-pill">
            <Sparkles :size="14" />
            Plataforma de newsletters y contenido para mentes modernas
          </span>
        </FadeIn>

        <div class="section-heading hero-heading">
          <FadeIn :delay="0.04" as="h1">
            <span id="hero-title" class="headline">
              Inspírate <span class="serif-accent">con</span> nosotros
            </span>
          </FadeIn>
          <FadeIn :delay="0.12">
            <p class="body-copy">
              Mindloop mantiene a los lectores cerca de las ideas que importan: publicación cuidadosa,
              herramientas útiles y una experiencia monocromática tranquila pensada para concentrarse.
            </p>
          </FadeIn>
        </div>

        <FadeIn :delay="0.16">
          <div class="subscriber-row">
            <AvatarStack />
            <div class="hero-stat">
              <strong>12,000+</strong>
              <span class="muted">suscriptores leyendo cada semana</span>
            </div>
          </div>
        </FadeIn>

        <FadeIn :delay="0.2" className="hero-form-block">
          <form class="form-field" @submit.prevent="handleSubmit" novalidate>
            <div class="form-name-grid">
              <div class="field-group">
                <input
                  id="first-name"
                  v-model="firstName"
                  class="input"
                  type="text"
                  autocomplete="given-name"
                  placeholder="Nombre"
                  aria-label="Nombre"
                />
              </div>
              <div class="field-group">
                <input
                  id="last-name"
                  v-model="lastName"
                  class="input"
                  type="text"
                  autocomplete="family-name"
                  placeholder="Apellido"
                  aria-label="Apellido"
                />
              </div>
            </div>

            <div class="input-wrap">
              <input
                id="email"
                v-model="email"
                class="input"
                type="email"
                inputmode="email"
                autocomplete="email"
                placeholder="Correo electrónico"
                aria-label="Correo electrónico"
                aria-describedby="email-message"
              />
              <GlassButton type="submit">
                Suscribirse
                <ArrowRight :size="16" />
              </GlassButton>
            </div>
            <p id="email-message" class="form-message" :data-tone="message.tone || undefined">
              {{ message.text || 'Sin spam. Solo lectura, escritura e ideas de calidad.' }}
            </p>
          </form>
        </FadeIn>
      </div>

      <FadeIn :delay="0.12" className="hero-panel">
        <div class="hero-panel-inner glass-card">
          <div class="hero-video-wrap video-shell video-shell--hero">
            <BackgroundVideo className="hero-video" :src="heroVideo" />
          </div>
          <div class="hero-panel-copy">
            <div class="hero-stats">
              <span class="hero-stat">Envíos diarios</span>
              <span class="hero-stat">Flujos pensados para escritores</span>
            </div>
            <p class="support-copy">
              Un hogar enfocado para pensamiento de largo formato, novedades de la comunidad y herramientas
              de distribución que mantienen todo en movimiento sin ruido visual.
            </p>
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
</template>
