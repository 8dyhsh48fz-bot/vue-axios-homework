<template>
  <div class="app-container">
    <el-menu
      :default-active="route.path"
      mode="horizontal"
      router
      class="top-nav"
    >
      <el-menu-item index="/search">题目一：按 ID 查询用户</el-menu-item>
      <el-menu-item index="/users">题目二：获取所有用户</el-menu-item>
    </el-menu>

    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style>
body {
  margin: 0;
  background-color: #f5f7fa;
  font-family: 'Microsoft YaHei', 'PingFang SC', sans-serif;
}

.top-nav {
  padding: 0 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.main-content {
  max-width: 960px;
  margin: 32px auto;
  padding: 0 20px;
}
</style>
