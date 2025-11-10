<template>
  <nav class="navbar navbar-expand-lg modern-header">
    <div class="container-fluid p-0">
      
      <button 
        class="btn btn-outline-secondary d-lg-none me-3" 
        @click="$emit('toggleSidebar')"
      >
        <i class="bi bi-list"></i>
      </button>

      
      <form class="d-none d-md-flex me-auto">
        <div class="input-group">
          <span class="input-group-text bg-light border-end-0"><i class="bi bi-search text-secondary"></i></span>
          <input class="form-control border-start-0" type="search" placeholder="Tìm kiếm..." aria-label="Search">
        </div>
      </form>

      
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item me-3">
          <a class="nav-link" href="#"><i class="bi bi-bell fs-5 text-secondary"></i></a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            <span class="badge text-bg-primary rounded-pill me-2">AD</span> Admin
          </a>
          <ul class="dropdown-menu dropdown-menu-end">
            <li><a class="dropdown-item" href="#"><i class="bi bi-person me-2"></i> Hồ sơ</a></li>
            <li><a class="dropdown-item" href="#"><i class="bi bi-gear me-2"></i> Cài đặt</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item text-danger" href="#"><i class="bi bi-box-arrow-right me-2"></i> Đăng xuất</a></li>
          </ul>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
defineEmits(['toggleSidebar']);
</script>

<style scoped>
/* CSS chính được xử lý trong modern-dashboard.css */
.form-control {
    border-radius: 0 0.25rem 0.25rem 0;
}
</style>