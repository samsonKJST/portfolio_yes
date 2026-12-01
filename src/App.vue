<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import MobileBottomNav from './components/MobileBottomNav.vue'
import CvModal from './components/CvModal.vue'
import AdminToastContainer from './components/admin/AdminToastContainer.vue'

const route = useRoute()
const cvModalOpen = ref(false)
const hidePublicChrome = computed(() => Boolean(route.meta?.hidePublicChrome))
</script>

<template>
  <div class="min-h-screen flex flex-col bg-surface text-on-surface">
    <AppHeader v-if="!hidePublicChrome" @open-cv="cvModalOpen = true" />

    <main class="flex-1 w-full bg-surface" :class="hidePublicChrome ? '' : 'pt-16 xl:pt-20'">
      <RouterView @open-cv="cvModalOpen = true" />
    </main>

    <AppFooter v-if="!hidePublicChrome" />
    <MobileBottomNav v-if="!hidePublicChrome" />
    <CvModal v-if="!hidePublicChrome" :open="cvModalOpen" @close="cvModalOpen = false" />
    <AdminToastContainer />
  </div>
</template>
