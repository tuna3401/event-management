<script setup>
import api from '@/api/axios';
import DashboardLayout from '@/components/layouts/DashboardLayout.vue';
import { ref,onMounted } from 'vue';

const event = ref([])

const fetchEvents = async () => {
    try {
        const res = await api.get('/events/{}')
    } catch (error) {
        
    }
}

onMounted(() => fetchEvents())
</script>

<template>
    <DashboardLayout>
        <h3>Chỉnh sửa sự kiện</h3>
        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label class="form-label">Tên sự kiện</label>
                <input 
                    class="form-control" 
                    type="text" 
                    v-model="data.name"
                    :class="{'is-invalid': errors.name}"
                >
                <span v-if="errors.name" class="invalid-feedback">{{ errors.name }}</span>
            </div>
            
            <div class="mb-3">
                <label class="form-label">Mô tả</label>
                <textarea 
                    class="form-control" 
                    v-model="data.description"
                    :class="{'is-invalid': errors.description}"
                ></textarea>
                <span v-if="errors.description" class="invalid-feedback">{{ errors.description }}</span>
            </div>
            
            <div class="mb-3">
                <label class="form-label">Ngày bắt đầu</label>
                <input 
                    class="form-control" 
                    type="datetime-local" 
                    v-model="data.start_time"
                    :class="{'is-invalid': errors.start_time}"
                >
                <span v-if="errors.start_time" class="invalid-feedback">{{ errors.start_time }}</span>
            </div>
            
            <div class="mb-3">
                <label class="form-label">Ngày kết thúc</label>
                <input 
                    class="form-control" 
                    type="datetime-local" 
                    v-model="data.end_time"
                    :class="{'is-invalid': errors.end_time}"
                >
                <span v-if="errors.end_time" class="invalid-feedback">{{ errors.end_time }}</span>
            </div>
            
            <button type="submit" class="btn btn-primary mt-4">Lưu</button>
        </form>
    </DashboardLayout>
</template>