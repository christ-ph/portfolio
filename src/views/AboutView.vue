<template>
  <div class="aboutview">
    <h1>AboutView</h1>
  </div>
</template>

<script setup>
import { usePortfolioData } from '@/composables/useData'
const { profile, skills, projects, experiences } = usePortfolioData()
</script>
