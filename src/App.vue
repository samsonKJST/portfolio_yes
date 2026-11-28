<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import MobileBottomNav from './components/MobileBottomNav.vue'
import CvModal from './components/CvModal.vue'

const cvModalOpen = ref(false)
</script>

<template>
  <div class="min-h-screen flex flex-col bg-surface text-on-surface">
    <AppHeader @open-cv="cvModalOpen = true" />

    <main class="flex-1 w-full pt-16 xl:pt-20 bg-surface">
      <RouterView @open-cv="cvModalOpen = true" />
    </main>

    <AppFooter />
    <MobileBottomNav />
    <CvModal :open="cvModalOpen" @close="cvModalOpen = false" />
  </div>
</template>
