<template>
  <div id="sidebar-wrapper" class="border-end">
    <div class="sidebar-heading">
      <i class="bi bi-calendar-check me-2 text-primary"></i> **EventPro**
    </div>
    <div class="list-group list-group-flush">
      
      <router-link to="/" class="list-group-item list-group-item-action nav-link-modern">
        <i class="bi bi-speedometer2 me-2"></i> Tổng Quan
      </router-link>
      <router-link to="/events" class="list-group-item list-group-item-action nav-link-modern">
        <i class="bi bi-calendar-event me-2"></i> Quản Lý Sự Kiện
      </router-link>
      <!-- <router-link to="/tickets" class="list-group-item list-group-item-action nav-link-modern">
        <i class="bi bi-ticket-fill me-2"></i> Vé & Thanh Toán
      </router-link>
      <router-link to="/reports" class="list-group-item list-group-item-action nav-link-modern">
        <i class="bi bi-graph-up me-2"></i> Báo Cáo
      </router-link>
      <router-link to="/users" class="list-group-item list-group-item-action nav-link-modern">
        <i class="bi bi-people me-2"></i> Người Dùng
      </router-link> -->
      
      <div class="mt-4 p-3 text-muted small text-uppercase">Tài Khoản</div>
      <router-link to="#" class="list-group-item list-group-item-action nav-link-modern">
        <i class="bi bi-person me-2"></i> Hồ Sơ
      </router-link>
      <router-link to="#" class="list-group-item list-group-item-action nav-link-modern">
        <i class="bi bi-gear me-2"></i> Cài Đặt
      </router-link>
    </div>
  </div>
</template>

<script setup>
// Yêu cầu: Đảm bảo Vue Router đã được cấu hình
</script>

<style scoped>
/* CSS chính được xử lý trong modern-dashboard.css */
.list-group-item {
    border: none; /* Loại bỏ border mặc định của Bootstrap */
}
</style>