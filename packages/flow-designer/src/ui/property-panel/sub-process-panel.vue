<template>
  <div class="subprocess-panel">
    <el-form :model="formData" label-width="100px" size="small">
      <el-form-item label="节点ID">
        <el-input v-model="formData.id" disabled />
      </el-form-item>
      <el-form-item label="节点类型">
        <el-input v-model="formData.type" disabled />
      </el-form-item>
      <el-form-item label="节点名称">
        <el-input v-model="formData.label" placeholder="请输入节点名称" @change="handleLabelChange" />
      </el-form-item>
      <el-form-item label="描述">
        <el-input
          v-model="formData.properties.description"
          type="textarea"
          :rows="2"
          placeholder="请输入节点描述"
          @change="handlePropsChange"
        />
      </el-form-item>
      <el-form-item label="节点状态">
        <el-select v-model="formData.properties.state" placeholder="请选择" @change="handlePropsChange">
          <el-option label="正常" value="normal" />
          <el-option label="激活" value="active" />
          <el-option label="完成" value="history" />
          <el-option label="错误" value="error" />
        </el-select>
      </el-form-item>
      <el-divider content-position="left">子流程配置</el-divider>
      <el-form-item label="流程Key">
        <el-input v-model="formData.properties.subProcessKey" placeholder="请输入子流程Key" @change="handlePropsChange" />
      </el-form-item>
      <el-form-item label="版本">
        <el-input v-model="formData.properties.subProcessVersion" placeholder="请输入版本号" @change="handlePropsChange" />
      </el-form-item>
      <el-form-item label="调用类型">
        <el-select v-model="formData.properties.callActivityType" placeholder="请选择" @change="handlePropsChange">
          <el-option label="同步" value="sync" />
          <el-option label="异步" value="async" />
        </el-select>
      </el-form-item>
    </el-form>
    <EditorProperties :data="formData" :lf="lf" @update="handleEditorUpdate" />
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import EditorProperties from './editor-properties.vue';
import type { BasePropertyPanelProps } from './types';

interface Props extends BasePropertyPanelProps {}

const props = defineProps<Props>();

const formData = ref<any>({
  id: '',
  type: 'subProcess',
  label: '子流程',
  properties: {
    description: '',
    state: 'normal',
    subProcessKey: '',
    subProcessVersion: '',
    callActivityType: 'sync'
  }
});

watch(() => props.data, (newData) => {
  if (newData) {
    formData.value = {
      id: newData.id || '',
      type: newData.type || 'subProcess',
      label: newData.label || '子流程',
      properties: {
        description: '',
        state: 'normal',
        subProcessKey: '',
        subProcessVersion: '',
        callActivityType: 'sync',
        ...newData.properties
      }
    };
  }
}, { immediate: true, deep: true });

const handleLabelChange = () => {
  props.onUpdate(formData.value);
};

const handlePropsChange = () => {
  props.onUpdate(formData.value);
};

const handleEditorUpdate = (data: any) => {
  formData.value = data;
  props.onUpdate(data);
};
</script>

<style scoped>
.subprocess-panel {
  width: 100%;
}
</style>
