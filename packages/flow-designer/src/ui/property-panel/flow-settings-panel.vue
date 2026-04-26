<template>
  <div class="flow-settings-panel">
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
      <el-form-item label="过期时间">
        <el-input v-model="flowData.expire_time" placeholder="请输入过期时间" />
      </el-form-item>
      <el-form-item label="实例URL">
        <el-input v-model="flowData.instance_url" placeholder="请输入实例URL" />
      </el-form-item>
      <el-form-item label="实例无类">
        <el-input v-model="flowData.instance_no_class" placeholder="请输入实例无类" />
      </el-form-item>
      <el-divider content-position="left">拦截器配置</el-divider>
      <el-form-item label="前置拦截器">
        <el-input
          v-model="flowData.pre_interceptors"
          type="textarea"
          :rows="2"
          placeholder="请输入前置拦截器，多个用逗号分隔"
        />
      </el-form-item>
      <el-form-item label="后置拦截器">
        <el-input
          v-model="flowData.post_interceptors"
          type="textarea"
          :rows="2"
          placeholder="请输入后置拦截器，多个用逗号分隔"
        />
      </el-form-item>
      <el-divider content-position="left">表单配置</el-divider>
      <el-form-item label="表单类型">
        <el-radio-group v-model="flowData.formType">
          <el-radio label="default">默认表单</el-radio>
          <el-radio label="custom">自定义表单</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item v-if="flowData.formType === 'custom'" label="自定义表单">
        <el-input
          v-model="flowData.customFormConfig"
          type="textarea"
          :rows="3"
          placeholder="请输入自定义表单配置"
        />
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import type { BasePropertyPanelProps } from './types';

interface Props extends BasePropertyPanelProps {}

const props = defineProps<Props>();
const emit = defineEmits(['update', 'close', 'save']);

const flowData = ref({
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
    flowData.value = {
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

// 监听flowData变化，触发update事件
watch(flowData, (newData) => {
  // 避免循环更新，只在数据真正变化时才触发update事件
  if (props.data && props.data.properties) {
    const isEqual = JSON.stringify(newData) === JSON.stringify(props.data.properties);
    if (!isEqual) {
      emit('update', newData);
    }
  } else {
    emit('update', newData);
  }
}, { deep: true });

defineExpose({
  flowData
});
</script>

<style scoped>
.flow-settings-panel {
  width: 100%;
}
</style>
