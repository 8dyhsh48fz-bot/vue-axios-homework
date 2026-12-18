<template>
  <el-card shadow="hover">
    <template #header>
      <div class="card-header">
        <span>所有用户列表（Axios 获取并渲染）</span>
        <div class="header-right">
          <el-tag type="success">共 {{ userList.length }} 条用户数据</el-tag>
          <el-button type="primary" size="small" :loading="loading" @click="fetchUsers">
            刷新数据
          </el-button>
        </div>
      </div>
    </template>

    <el-table v-loading="loading" :data="userList" border stripe style="width: 100%">
      <el-table-column prop="id" label="ID" width="80" align="center" />
      <el-table-column prop="name" label="姓名" width="100" align="center" />
      <el-table-column prop="gender" label="性别" width="70" align="center" />
      <el-table-column prop="age" label="年龄" width="70" align="center" />
      <el-table-column prop="major" label="专业" min-width="140" />
      <el-table-column prop="phone" label="联系电话" width="135" />
      <el-table-column prop="email" label="邮箱" min-width="180" />
    </el-table>
  </el-card>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'

const userList = ref([])
const loading = ref(false)

const fetchUsers = async () => {
  loading.value = true
  try {
    const res = await axios.get('/api/users')
    if (res.data.code === 200) {
      userList.value = res.data.data
    }
  } catch (err) {
    ElMessage.error('获取用户列表失败，请检查后端服务是否已启动')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchUsers()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: 600;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>
