import { createRouter, createWebHistory } from 'vue-router'
import HomeView     from '@/views/HomeView.vue'
import ProjectsView from '@/views/ProjectsView.vue'
import AboutView    from '@/views/AboutView.vue'
import ContactView  from '@/views/ContactView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/',         component: HomeView     },
    { path: '/projets',  component: ProjectsView },
    { path: '/about',    component: AboutView    },
    { path: '/contact',  component: ContactView  },
  ]
})
