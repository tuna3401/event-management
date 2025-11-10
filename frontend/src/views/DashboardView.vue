<template>
  <DashboardLayout>
    <div class="row g-4 mb-5">
      
      <div class="col-xl-3 col-md-6">
        <div class="card card-modern p-3">
          <p class="text-secondary small text-uppercase mb-2">Sự kiện đã lên lịch</p>
          <div class="d-flex justify-content-between align-items-center">
            <h2 class="display-5 fw-bold text-primary">24</h2>
            <i class="bi bi-calendar-event fs-1 text-primary opacity-50"></i>
          </div>
          <p class="text-success small mt-2 mb-0"><i class="bi bi-arrow-up me-1"></i> +5% so với tháng trước</p>
        </div>
      </div>
      
      <div class="col-xl-3 col-md-6">
        <div class="card card-modern p-3">
          <p class="text-secondary small text-uppercase mb-2">Khách đăng ký mới</p>
          <div class="d-flex justify-content-between align-items-center">
            <h2 class="display-5 fw-bold text-success">1.5K</h2>
            <i class="bi bi-person-check fs-1 text-success opacity-50"></i>
          </div>
          <p class="text-danger small mt-2 mb-0"><i class="bi bi-arrow-down me-1"></i> -2% so với hôm qua</p>
        </div>
      </div>
      
      <div class="col-xl-3 col-md-6">
        <div class="card card-modern p-3">
          <p class="text-secondary small text-uppercase mb-2">Doanh thu dự kiến</p>
          <div class="d-flex justify-content-between align-items-center">
            <h2 class="display-5 fw-bold text-warning">85M</h2>
            <i class="bi bi-currency-dollar fs-1 text-warning opacity-50"></i>
          </div>
          <p class="text-success small mt-2 mb-0"><i class="bi bi-arrow-up me-1"></i> +12% quý này</p>
        </div>
      </div>
      
      <div class="col-xl-3 col-md-6">
        <div class="card card-modern p-3">
          <p class="text-secondary small text-uppercase mb-2">Tỷ lệ tham dự</p>
          <div class="d-flex justify-content-between align-items-center">
            <h2 class="display-5 fw-bold text-info">78%</h2>
            <i class="bi bi-bar-chart-line fs-1 text-info opacity-50"></i>
          </div>
          <p class="text-muted small mt-2 mb-0">Dữ liệu từ 3 sự kiện gần nhất</p>
        </div>
      </div>
    </div>

    
    <div class="row g-4">
      <div class="col-lg-8">
        <div class="card card-modern p-4">
          <h5 class="card-title text-primary mb-3">Hiệu suất Đăng ký (Hàng tháng)</h5>
          <div class="placeholder-chart p-5 text-center bg-light rounded">
            <p class="text-secondary">Placeholder cho biểu đồ đường (Line Chart)</p>
          </div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="card card-modern p-4">
          <h5 class="card-title text-primary mb-3">Sự kiện sắp diễn ra</h5>
          <ul class="list-group list-group-flush">
            <li class="list-group-item d-flex justify-content-between align-items-center border-bottom">
              Hội thảo Vue.js <span class="badge text-bg-info">Ngày mai</span>
            </li>
            <li class="list-group-item d-flex justify-content-between align-items-center border-bottom">
              Gala Dinner 2025 <span class="badge text-bg-secondary">Thứ Sáu</span>
            </li>
            <li class="list-group-item d-flex justify-content-between align-items-center">
              Tech Summit <span class="badge text-bg-warning">Tuần sau</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import DashboardLayout from '@/components/layouts/DashboardLayout.vue';
</script>

<style scoped>
/* Style nội dung trang nếu cần */
.list-group-item {
    padding-left: 0;
    padding-right: 0;
}
</style>