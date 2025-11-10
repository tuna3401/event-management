<template>
  <div class="d-flex" :class="{ 'toggled': isSidebarToggled }" id="wrapper">
    
    <AppSidebar />
    
    <div id="page-content-wrapper" class="flex-grow-1">
      
      <AppHeader @toggle-sidebar="toggleSidebar" />

      
      <div class="container-fluid flex-grow-1">
        <slot></slot>
      </div>
      
      
      <footer class="text-center p-3 text-muted">
        Event Manager &copy; 2025 | Modern UI Template
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import AppHeader from '../shared/AppHeader.vue';
import AppSidebar from '../shared/AppSidebar.vue';

const isSidebarToggled = ref(false);

const toggleSidebar = () => {
  isSidebarToggled.value = !isSidebarToggled.value;
};
</script>

<style scoped>
/* CSS chính được xử lý trong modern-dashboard.css */
</style>