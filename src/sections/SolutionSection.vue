<script setup>
import { BookOpenText, PenTool, Users, Upload } from 'lucide-vue-next'
import BackgroundVideo from '../components/BackgroundVideo.vue'
import FadeIn from '../components/FadeIn.vue'
import SectionHeading from '../components/SectionHeading.vue'

const solutionVideo =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4'

const features = [
  {
    icon: BookOpenText,
    title: 'Feed curado',
    description: 'Entrega primero las historias correctas, con más pulso editorial y menos ruido.',
  },
  {
    icon: PenTool,
    title: 'Herramientas para escribir',
    description: 'Escribe, pule y publica desde un sistema diseñado para mantener las ideas en movimiento.',
  },
  {
    icon: Users,
    title: 'Comunidad',
    description: 'Construye confianza con una experiencia consistente que invita a los lectores a volver cada semana.',
  },
  {
    icon: Upload,
    title: 'Distribución',
    description:
      'Diseña cada publicación para alcanzar más, retener mejor y generar interacción repetida en varios canales.',
  },
]
</script>

<template>
  <section class="section subtle-border-top" id="use-cases" aria-labelledby="solution-title">
    <div class="site-container solution-grid">
      <div class="solution-copy">
        <FadeIn>
          <SectionHeading
            kicker="Casos de uso"
            titleId="solution-title"
            title="La solución es <span class='serif-accent'>silenciosa</span>, y ese es el punto."
            subtitle="Mindloop ofrece a los equipos de newsletters un lienzo monocromático para narrativa, utilidad y crecimiento, sin sacrificar elegancia."
          />
        </FadeIn>

        <FadeIn :delay="0.1" className="solution-media feature-video-wrap glass-card video-shell">
          <BackgroundVideo className="feature-video" :src="solutionVideo" />
        </FadeIn>
      </div>

      <div class="feature-grid">
        <FadeIn v-for="(feature, index) in features" :key="feature.title" :delay="0.08 * index">
          <article class="feature-card glass-card">
            <span class="icon-badge">
              <component :is="feature.icon" :size="16" />
            </span>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </article>
        </FadeIn>
      </div>
    </div>
  </section>
</template>
