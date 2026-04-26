<template>
  <div class="custom-flow-settings-panel">
    <h3>自定义流程设置面板</h3>
    <el-form :model="flowData" label-width="120px" size="small">
      <el-form-item label="流程名称">
        <el-input v-model="flowData.name" placeholder="请输入流程名称" />
      </el-form-item>
      <el-form-item label="显示名称">
        <el-input v-model="flowData.display_name" placeholder="请输入显示名称" />
      </el-form-item>
      <el-form-item label="流程Key">
        <el-input v-model="flowData.key" placeholder="请输入流程Key" />
      </el-form-item>
      <el-form-item label="版本">
        <el-input v-model="flowData.version" placeholder="请输入版本号" />
      </el-form-item>
      <el-form-item label="流程状态">
        <el-select v-model="flowData.status" placeholder="请选择流程状态">
          <el-option label="启用" value="active" />
          <el-option label="禁用" value="inactive" />
        </el-select>
      </el-form-item>
      <el-form-item label="描述">
        <el-input
          v-model="flowData.description"
          type="textarea"
          :rows="3"
          placeholder="请输入流程描述"
        />
      </el-form-item>
    </el-form>
    <div class="panel-footer">
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleSave">确定</el-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';

interface Props {
  data?: any;
  lf?: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['update', 'save', 'cancel']);

const flowData = ref({
  name: '',
  display_name: '',
  key: '',
  version: '1.0',
  status: 'active',
  description: ''
});

watch(() => props.data, (newData) => {
  if (newData && newData.properties) {
    flowData.value = {
      name: newData.properties.name || '',
      display_name: newData.properties.display_name || '',
      key: newData.properties.key || '',
      version: newData.properties.version || '1.0',
      status: newData.properties.status || 'active',
      description: newData.properties.description || ''
    };
  }
}, { immediate: true, deep: true });

watch(flowData, (newData) => {
  emit('update', newData);
}, { deep: true });

const handleSave = () => {
  emit('save', flowData.value);
};

const handleCancel = () => {
  emit('cancel');
};

defineExpose({
  flowData
});
</script>

<style scoped>
.custom-flow-settings-panel {
  width: 100%;
}

.custom-flow-settings-panel h3 {
  margin-bottom: 20px;
  color: #303133;
}

.panel-footer {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e4e7ed;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
