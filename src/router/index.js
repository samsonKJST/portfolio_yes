import { createRouter, createWebHistory } from 'vue-router'
import { ensureAuthReady, isAdmin } from '../composables/useAdminAuth'
import HomeView from '../views/HomeView.vue'
import ParcoursView from '../views/ParcoursView.vue'
import CompetencesView from '../views/CompetencesView.vue'
import InnovationsView from '../views/InnovationsView.vue'

const AdminLayout = () => import('../components/admin/AdminLayout.vue')
const AdminLoginView = () => import('../views/admin/AdminLoginView.vue')
const AdminResetPasswordView = () => import('../views/admin/AdminResetPasswordView.vue')
const AdminDashboardView = () => import('../views/admin/AdminDashboardView.vue')
const AdminProfileView = () => import('../views/admin/AdminProfileView.vue')
const AdminExperiencesView = () => import('../views/admin/AdminExperiencesView.vue')
const AdminEducationsView = () => import('../views/admin/AdminEducationsView.vue')
const AdminCertificationsView = () => import('../views/admin/AdminCertificationsView.vue')
const AdminSkillsView = () => import('../views/admin/AdminSkillsView.vue')
const AdminProjectsView = () => import('../views/admin/AdminProjectsView.vue')
const AdminMessagesView = () => import('../views/admin/AdminMessagesView.vue')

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
      path: '/admin/login',
      name: 'admin-login',
      component: AdminLoginView,
      meta: {
        title: 'Connexion Administration — Portfolio',
        hidePublicChrome: true,
        guestOnlyAdmin: true
      }
    },
    {
      path: '/admin/reset-password',
      name: 'admin-reset-password',
      component: AdminResetPasswordView,
      meta: {
        title: 'Réinitialisation du mot de passe — Portfolio',
        hidePublicChrome: true
      }
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: {
        hidePublicChrome: true,
        requiresAdmin: true
      },
      children: [
        {
          path: '',
          name: 'admin-dashboard',
          component: AdminDashboardView,
          meta: { title: 'Tableau de bord — Admin Portfolio', adminTitle: 'Tableau de bord' }
        },
        {
          path: 'profil',
          name: 'admin-profile',
          component: AdminProfileView,
          meta: { title: 'Gestion du Profil — Admin Portfolio', adminTitle: 'Profil & Indicateurs' }
        },
        {
          path: 'experiences',
          name: 'admin-experiences',
          component: AdminExperiencesView,
          meta: { title: 'Expériences — Admin Portfolio', adminTitle: 'Expériences professionnelles' }
        },
        {
          path: 'formations',
          name: 'admin-educations',
          component: AdminEducationsView,
          meta: { title: 'Formations — Admin Portfolio', adminTitle: 'Formations & Diplômes' }
        },
        {
          path: 'certifications',
          name: 'admin-certifications',
          component: AdminCertificationsView,
          meta: { title: 'Certifications — Admin Portfolio', adminTitle: 'Certifications' }
        },
        {
          path: 'competences',
          name: 'admin-skills',
          component: AdminSkillsView,
          meta: { title: 'Compétences — Admin Portfolio', adminTitle: 'Compétences, Protocoles & Instruments' }
        },
        {
          path: 'projets',
          name: 'admin-projects',
          component: AdminProjectsView,
          meta: { title: 'Projets — Admin Portfolio', adminTitle: 'Projets & Réalisations' }
        },
        {
          path: 'messages',
          name: 'admin-messages',
          component: AdminMessagesView,
          meta: { title: 'Messages — Admin Portfolio', adminTitle: 'Messages de contact' }
        }
      ]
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

router.beforeEach(async (to) => {
  await ensureAuthReady()

  if (to.matched.some((record) => record.meta?.requiresAdmin)) {
    if (!isAdmin.value) {
      return {
        name: 'admin-login',
        query: { redirect: to.fullPath }
      }
    }
  }

  if (to.meta?.guestOnlyAdmin && isAdmin.value) {
    return { name: 'admin-dashboard' }
  }

  return true
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
