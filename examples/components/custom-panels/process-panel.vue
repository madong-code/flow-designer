<template>
  <div class="process-panel">
    <h3>流程设置面板</h3>
    <el-form :model="processData" label-width="120px" size="small">
      <el-form-item label="流程名称">
        <el-input v-model="processData.name" placeholder="请输入流程名称" />
      </el-form-item>
      <el-form-item label="显示名称">
        <el-input v-model="processData.display_name" placeholder="请输入显示名称" />
      </el-form-item>
      <el-form-item label="流程Key">
        <el-input v-model="processData.key" placeholder="请输入流程Key" />
      </el-form-item>
      <el-form-item label="版本">
        <el-input v-model="processData.version" placeholder="请输入版本号" />
      </el-form-item>
      <el-form-item label="过期时间">
        <el-date-picker
          v-model="processData.expire_time"
          type="date"
          placeholder="选择过期时间"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>
      <el-form-item label="实例URL">
        <el-input v-model="processData.instance_url" placeholder="请输入实例URL" />
      </el-form-item>
      <el-form-item label="实例无类">
        <el-input v-model="processData.instance_no_class" placeholder="请输入实例无类" />
      </el-form-item>
      <el-divider content-position="left">拦截器配置</el-divider>
      <el-form-item label="前置拦截器">
        <el-input
          v-model="processData.pre_interceptors"
          type="textarea"
          :rows="2"
          placeholder="请输入前置拦截器，多个用逗号分隔"
        />
      </el-form-item>
      <el-form-item label="后置拦截器">
        <el-input
          v-model="processData.post_interceptors"
          type="textarea"
          :rows="2"
          placeholder="请输入后置拦截器，多个用逗号分隔"
        />
      </el-form-item>
      <el-divider content-position="left">表单配置</el-divider>
      <el-form-item label="表单类型">
        <el-radio-group v-model="processData.formType">
          <el-radio value="default">默认表单</el-radio>
          <el-radio value="custom">自定义表单</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item v-if="processData.formType === 'custom'" label="自定义表单">
        <el-input
          v-model="processData.customFormConfig"
          type="textarea"
          :rows="3"
          placeholder="请输入自定义表单配置"
        />
      </el-form-item>
    </el-form>
    <div class="panel-footer">
      <el-button @click="handleCancel">关闭</el-button>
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
const emit = defineEmits(['update', 'cancel']);

const processData = ref({
  name: '',
  display_name: '',
  key: '',
  version: '1.0',
  expire_time: '',
  instance_url: '',
  instance_no_class: '',
  pre_interceptors: '',
  post_interceptors: '',
  formType: 'default',
  customFormConfig: ''
});

watch(() => props.data, (newData) => {
  if (newData && newData.properties) {
    processData.value = {
      name: newData.properties.name || '',
      display_name: newData.properties.display_name || '',
      key: newData.properties.key || '',
      version: newData.properties.version || '1.0',
      expire_time: newData.properties.expire_time || '',
      instance_url: newData.properties.instance_url || '',
      instance_no_class: newData.properties.instance_no_class || '',
      pre_interceptors: newData.properties.pre_interceptors || '',
      post_interceptors: newData.properties.post_interceptors || '',
      formType: newData.properties.formType || 'default',
      customFormConfig: newData.properties.customFormConfig || ''
    };
  }
}, { immediate: true, deep: true });

watch(processData, (newData) => {
  // 避免递归更新，只有当数据确实变化时才触发更新
  if (JSON.stringify(newData) !== JSON.stringify(props.data?.properties)) {
    emit('update', newData);
  }
}, { deep: true });

const handleCancel = () => {
  emit('cancel');
};

defineExpose({
  processData
});
</script>

<style scoped>
.process-panel {
  width: 100%;
}

.process-panel h3 {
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
