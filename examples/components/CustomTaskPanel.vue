<template>
  <div class="custom-task-panel">
    <el-form :model="formData" label-width="80px">
      <el-form-item label="任务名称">
        <el-input v-model="formData.label" placeholder="请输入任务名称" />
      </el-form-item>
      <el-form-item label="负责人">
        <el-select v-model="formData.properties.assignee" placeholder="请选择负责人">
          <el-option label="张三" value="张三" />
          <el-option label="李四" value="李四" />
          <el-option label="王五" value="王五" />
        </el-select>
      </el-form-item>
      <el-form-item label="截止日期">
        <el-date-picker
          v-model="formData.properties.dueDate"
          type="date"
          placeholder="选择日期"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="优先级">
        <el-radio-group v-model="formData.properties.priority">
          <el-radio label="高">高</el-radio>
          <el-radio label="中">中</el-radio>
          <el-radio label="低">低</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="描述">
        <el-input
          v-model="formData.description"
          type="textarea"
          :rows="3"
          placeholder="请输入任务描述"
        />
      </el-form-item>
    </el-form>
  </div>
</template>
<script lang="ts" setup>
import { ref, watch, onMounted } from 'vue';

const props = defineProps({
  id: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  properties: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits(['update:data']);

const formData = ref({
  id: props.id,
  type: props.type,
  label: props.label,
  description: props.description,
  properties: {
    assignee: props.properties.assignee || '',
    dueDate: props.properties.dueDate || '',
    priority: props.properties.priority || '中'
  }
});

watch(() => props, (newProps) => {
  formData.value = {
    id: newProps.id,
    type: newProps.type,
    label: newProps.label,
    description: newProps.description,
    properties: {
      assignee: newProps.properties.assignee || '',
      dueDate: newProps.properties.dueDate || '',
      priority: newProps.properties.priority || '中'
    }
  };
}, { deep: true });

watch(formData, (newData) => {
  emit('update:data', newData);
}, { deep: true });
</script>
<style scoped>
.custom-task-panel {
  width: 100%;
}
</style>