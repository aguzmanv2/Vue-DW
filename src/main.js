import { createApp } from 'vue'
import { MotionPlugin } from '@vueuse/motion'
import App from './App.vue'

import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/instrument-serif/400-italic.css'

import './styles/animations.css'
import './styles/components.css'
import './styles/global.css'
import './styles/variables.css'

createApp(App).use(MotionPlugin).mount('#app')
