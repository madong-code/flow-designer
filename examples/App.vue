<script setup lang="ts">
import { ref } from 'vue';
import AntdDemo from './components/HomeAntd.vue';
import EpDemo from './components/HomeEp.vue';
import HomePro from './components/HomePro.vue';

const currentDemo = ref<'antd' | 'ep' | 'pro'>('ep');
</script>

<template>
  <div class="demo-container">
    <div class="version-switch">
      <h1>Flow Designer 多版本演示</h1>
      <div class="buttons">
        <button
          :class="{ active: currentDemo === 'ep' }"
          @click="currentDemo = 'ep'"
        >
          Element Plus 专用版本
        </button>
        <button
          :class="{ active: currentDemo === 'antd' }"
          @click="currentDemo = 'antd'"
        >
          通用版本
        </button>
        <button
          :class="{ active: currentDemo === 'pro' }"
          @click="currentDemo = 'pro'"
        >
          Pro 版本
        </button>
      </div>
    </div>
    <div class="demo-content">
      <EpDemo v-if="currentDemo === 'ep'" />
      <AntdDemo v-else-if="currentDemo === 'antd'" />
      <HomePro v-else-if="currentDemo === 'pro'" />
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
.buttons {
  display: flex;
  gap: 12px;
}
.buttons button {
  padding: 8px 16px;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;
  border-radius: 4px;
}
.buttons button.active {
  background: #3068EC;
  color: white;
  border-color: #3068EC;
}
.demo-content {
  flex: 1;
  overflow: hidden;
}
</style>