// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'
import ListEvent from '../views/ListEvent.vue'
import CreateEvent from '@/views/CreateEvent.vue'
import EditEvent from '@/views/EditEvent.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'index', component: DashboardView},
    { path: '/events', name: 'events', component: ListEvent },
    { path: '/events/create', name: 'createEvent', component:  CreateEvent},
    { path: '/events/edit' , name: 'editEvent' , component: EditEvent}
  ],
})

export default router

