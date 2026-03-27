<template>
  <div class="projectsview">
    <h1>ProjectsView</h1>
  </div>
</template>

<script setup>
import { usePortfolioData } from '@/composables/useData'
const { profile, skills, projects, experiences } = usePortfolioData()
</script>
