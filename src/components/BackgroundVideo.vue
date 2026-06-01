<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  src: {
    type: String,
    required: true,
  },
  className: {
    type: String,
    default: '',
  },
  poster: {
    type: String,
    default: '',
  },
  autoPlay: {
    type: Boolean,
    default: true,
  },
  loop: {
    type: Boolean,
    default: true,
  },
  muted: {
    type: Boolean,
    default: true,
  },
})

const videoRef = ref(null)
let hlsInstance = null

const attachVideo = async () => {
  const video = videoRef.value
  if (!video) return

  if (hlsInstance) {
    hlsInstance.destroy()
    hlsInstance = null
  }

  if (props.src.endsWith('.m3u8')) {
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = props.src
    } else {
      const { default: Hls } = await import('hls.js')
      if (Hls.isSupported()) {
        hlsInstance = new Hls()
        hlsInstance.loadSource(props.src)
        hlsInstance.attachMedia(video)
      }
    }
  } else {
    video.src = props.src
  }
}

onMounted(() => {
  void attachVideo()
})

watch(
  () => props.src,
  () => {
    void attachVideo()
  },
)

onBeforeUnmount(() => {
  if (hlsInstance) {
    hlsInstance.destroy()
    hlsInstance = null
  }
})
</script>

<template>
  <video
    ref="videoRef"
    :class="className"
    :poster="poster || undefined"
    :autoplay="autoPlay"
    :loop="loop"
    :muted="muted"
    playsinline
    preload="metadata"
  />
</template>
