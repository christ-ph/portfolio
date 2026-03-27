<template>
  <div class="contactview">
    <h1>ContactView</h1>
  </div>
</template>

<script setup>
import { usePortfolioData } from '@/composables/useData'
const { profile, skills, projects, experiences } = usePortfolioData()
</script>
