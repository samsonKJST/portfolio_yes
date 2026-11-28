import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ParcoursView from '../views/ParcoursView.vue'
import CompetencesView from '../views/CompetencesView.vue'
import InnovationsView from '../views/InnovationsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'a-propos',
      component: HomeView,
      meta: { title: 'Accueil — Diomande Massa Jean Yves', mobileTitle: 'Accueil' }
    },
    {
      path: '/parcours-experiences',
      name: 'parcours-experiences',
      component: ParcoursView,
      meta: { title: 'Parcours & Expériences — Diomande M. J. Yves', mobileTitle: 'Parcours' }
    },
    {
      path: '/competences-laboratoire',
      name: 'competences-laboratoire',
      component: CompetencesView,
      meta: { title: 'Compétences Laboratoire — Diomande M. J. Yves', mobileTitle: 'Labo Compétences' }
    },
    {
      path: '/innovations-projets',
      name: 'innovations-projets',
      component: InnovationsView,
      meta: { title: 'Innovations & Certifications — Diomande M. J. Yves', mobileTitle: 'Innovations' }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        top: 96,
        behavior: 'smooth'
      }
    }
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
