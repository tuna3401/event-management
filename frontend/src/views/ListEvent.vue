<script setup>
import { ref, onMounted } from 'vue'
import api from '@/api/axios'
import DashboardLayout from '@/components/layouts/DashboardLayout.vue'
import { RouterLink } from 'vue-router'


// Biến state
const events = ref([])
const currentPage = ref(1)
const lastPage = ref(1)
const loading = ref(true)
const error = ref(null)

const fetchEvents = async (page = 1) => {
  loading.value = true
  error.value = null
  try {
    const res = await api.get(`/events?page=${page}`)
    const data = res.data.events

    events.value = data.data
    currentPage.value = data.current_page
    lastPage.value = data.last_page
  } catch (err) {
    console.error('Lỗi khi tải dữ liệu sự kiện:', err)
    error.value = err.message
    events.value = []
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchEvents(1))

const goToPage = (page) => {
  if (page >= 1 && page <= lastPage.value) {
    fetchEvents(page)
  }
}
</script>

<template>
  <DashboardLayout>
    <router-link to="/events/create" class="btn btn-sm btn-success mt-4">Thêm sự kiện mới</router-link>
    <div class="container my-5">

      <h2 class="mb-4">Danh sách Sự Kiện</h2>

      <!-- Loading -->
      <div v-if="loading" class="alert alert-info">
        ⏳ Đang tải...
      </div>

      <!-- Error -->
      <div v-else-if="error" class="alert alert-danger">
        ❌ Lỗi: {{ error }}
      </div>

      <!-- Table events -->
      <div v-else class="table-responsive">
        <table class="table table-bordered table-striped table-hover">
          <thead class="table-light">
            <tr>
              <th scope="col">Stt</th>
              <th scope="col">User ID</th>
              <th scope="col">Tên sự kiện</th>
              <th scope="col">Mô tả</th>
              <th scope="col">Bắt đầu</th>
              <th scope="col">Kết thúc</th>
              <th scope="col">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="event in events" :key="event.id">
              <td>{{ event.id }}</td>
              <td width="80">{{ event.user_id }}</td>
              <td>{{ event.name }}</td>
              <td>{{ event.description }}</td>
              <td>{{ new Date(event.start_time).toLocaleString() }}</td>
              <td>{{ new Date(event.end_time).toLocaleString() }}</td>
              <td>
                <button class="border-0 bg-transparent">
                  <i class="fa-solid fa-trash"></i>
                </button>
                <router-link :to="`/events/edit/${event.id}`">
                  <i class="fa-solid fa-pen-to-square"></i>
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty state -->
      <div v-if="events?.length === 0 && !loading && !error" class="text-muted mt-3">
        Chưa có sự kiện nào.
      </div>

      <!-- Pagination -->
      <nav v-if="lastPage > 1" class="mt-4">
        <ul class="pagination justify-content-center">
          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <button class="page-link" @click="goToPage(currentPage - 1)">Trang trước</button>
          </li>

          <li class="page-item disabled">
            <span class="page-link">{{ currentPage }} / {{ lastPage }}</span>
          </li>

          <li class="page-item" :class="{ disabled: currentPage === lastPage }">
            <button class="page-link" @click="goToPage(currentPage + 1)">Trang sau</button>
          </li>
        </ul>
      </nav>

    </div>
  </DashboardLayout>
</template>
