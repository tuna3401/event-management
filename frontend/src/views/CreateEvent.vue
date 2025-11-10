<script setup>
import api from '@/api/axios';
import DashboardLayout from '@/components/layouts/DashboardLayout.vue';
import { reactive } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()
const data = reactive({
    name: '',
    description: '',
    start_time: '',
    end_time: ''
})
// Khởi tạo errors rỗng để dễ dàng thêm/bóc lỗi
const errors = reactive({}) 

const validateForm = () => {
    // Xóa lỗi cũ
    Object.keys(errors).forEach(key => delete errors[key])
    let isValid = true

    // 1. Kiểm tra Tên sự kiện
    if (!data.name.trim()) {
        errors.name = 'Tên sự kiện không được để trống.'
        isValid = false
    }
    
    // 2. Kiểm tra Mô tả (Đã sửa lỗi gán nhầm cho errors.name)
    if (!data.description.trim()) {
        errors.description = 'Mô tả không được để trống.' // Sửa lỗi này
        isValid = false
    }
    
    const startTime = new Date(data.start_time);
    const endTime = new Date(data.end_time);

    // 3. Kiểm tra trường thời gian không được trống
    if (!data.start_time) {
        errors.start_time = 'Vui lòng chọn ngày bắt đầu.';
        isValid = false;
    }

    if (!data.end_time) {
        errors.end_time = 'Vui lòng chọn ngày kết thúc.';
        isValid = false;
    }

    // 4. Kiểm tra logic thời gian
    if (data.start_time && data.end_time && endTime <= startTime) {
        errors.end_time = 'Ngày kết thúc phải sau ngày bắt đầu.';
        isValid = false;
    }

    return isValid;
}


const handleSubmit = async () => {
    if (!validateForm()) {
        // Thông báo cho người dùng xem lỗi
        alert('Vui lòng kiểm tra lại các trường bị lỗi.');
        return; 
    }
    try {
        const response = await api.post('/events', data)
        console.log('Server response:', response.data)
        alert("Thêm mới thành công")
        router.push('/')
    } catch (error) {
        console.error('Lỗi khi gửi dữ liệu:', error)
        alert('Gửi thất bại! Vui lòng kiểm tra kết nối hoặc dữ liệu server.');
    }
}
</script>

<template>
    <DashboardLayout>
        <div class="container my-5">
            <h3 class="mb-4">Thêm sự kiện mới</h3>
        </div>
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
<style scoped>
/* Thêm khoảng cách nếu cần thiết */
.mb-3 {
    margin-bottom: 1.5rem !important;
}
</style>