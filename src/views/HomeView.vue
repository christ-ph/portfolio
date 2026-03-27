<template>
  <div class="homeview">
    <h1>HomeView</h1>
  </div>
</template>

<script setup>
import { usePortfolioData } from '@/composables/useData'
const { profile, skills, projects, experiences } = usePortfolioData()
</script>
