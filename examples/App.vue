<script setup lang="ts">
import HomePro from './components/HomePro.vue';
</script>

<template>
  <div class="demo-container">
    <div class="demo-content">
      <HomePro />
    </div>
  </div>
</template>

<style scoped>
.demo-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.version-switch {
  padding: 20px;
  background: #f5f5f5;
  border-bottom: 1px solid #ddd;
}

.version-switch h1 {
  margin: 0 0 16px 0;
  font-size: 20px;
}

.demo-content {
  flex: 1;
  overflow: hidden;
}
</style>