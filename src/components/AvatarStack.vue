<template>
  <div class="avatar-stack" aria-label="Suscriptores recientes">
    <img :src="avatar1" alt="Avatar de miembro de la comunidad 1" />
    <img :src="avatar2" alt="Avatar de miembro de la comunidad 2" />
    <img :src="avatar3" alt="Avatar de miembro de la comunidad 3" />
  </div>
</template>

<script setup>
import avatar1 from '../assets/avatar-1.png'
import avatar2 from '../assets/avatar-2.png'
import avatar3 from '../assets/avatar-3.png'
</script>
