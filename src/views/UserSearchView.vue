<template>
  <el-card class="search-card" shadow="hover">
    <template #header>
      <div class="card-header">
        <span>按 ID 查询用户信息（Axios 请求）</span>
        <el-tag type="info">GET /api/users/{id}</el-tag>
      </div>
    </template>

    <div class="search-bar">
      <el-input
        v-model="userId"
        placeholder="请输入用户 ID（如 1001~1005，或输入 9999 测试查无此人）"
        clearable
        @keyup.enter="handleSearch"
      />
      <el-button type="primary" :loading="loading" @click="handleSearch">
        查询
      </el-button>
    </div>

    <!-- 查询结果展示区 -->
    <div v-if="hasSearched" class="result-area">
      <template v-if="userData">
        <el-alert
          title="查询成功，已通过 Axios 获取到用户数据"
          type="success"
          :closable="false"
          show-icon
          style="margin-bottom: 16px"
        />
        <el-descriptions :column="2" border>
          <el-descriptions-item label="用户 ID">{{ userData.id }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ userData.name }}</el-descriptions-item>
          <el-descriptions-item label="性别">{{ userData.gender }}</el-descriptions-item>
          <el-descriptions-item label="年龄">{{ userData.age }} 岁</el-descriptions-item>
          <el-descriptions-item label="专业">{{ userData.major }}</el-descriptions-item>
          <el-descriptions-item label="联系电话">{{ userData.phone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱" :span="2">{{ userData.email }}</el-descriptions-item>
        </el-descriptions>
      </template>

      <template v-else>
        <el-alert
          :title="`查无此人（未找到 ID 为 ${lastQueryId} 的用户）`"
          type="error"
          :closable="false"
          show-icon
          style="margin-bottom: 12px"
        />
        <el-empty description="查无此人" :image-size="90" />
      </template>
    </div>
  </el-card>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'

const userId = ref('')
const lastQueryId = ref('')
const loading = ref(false)
const hasSearched = ref(false)
const userData = ref(null)

const handleSearch = async () => {
  const id = userId.value.trim()
  if (!id) {
    ElMessage.warning('请先输入要查询的用户 ID')
    return
  }

  loading.value = true
  lastQueryId.value = id
  try {
    const res = await axios.get(`/api/users/${encodeURIComponent(id)}`)
    hasSearched.value = true
    if (res.data.code === 200 && res.data.data) {
      userData.value = res.data.data
    } else {
      userData.value = null
    }
  } catch (err) {
    hasSearched.value = true
    userData.value = null
    ElMessage.error('请求失败，请检查后端服务是否已启动')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.search-card {
  max-width: 720px;
  margin: 30px auto;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: 600;
}

.search-bar {
  display: flex;
  gap: 12px;
}

.result-area {
  margin-top: 24px;
}
</style>
