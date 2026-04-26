<template>
  <div class="custom-panel">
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
    </el-form>
    <el-divider content-position="left">自定义属性</el-divider>
    <div v-for="(value, key) in customDynamicProps" :key="key">
      <el-form-item :label="String(key)">
        <el-input
          v-model="formData.properties[key]"
          :placeholder="`请输入${String(key)}`"
          @change="handlePropsChange"
        />
      </el-form-item>
    </div>
    <EditorProperties :data="formData" :lf="lf" @update="handleEditorUpdate" />
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, computed } from 'vue';
import EditorProperties from './editor-properties.vue';
import type { BasePropertyPanelProps } from './types';

interface Props extends BasePropertyPanelProps {}

const props = defineProps<Props>();

const formData = ref<any>({
  id: '',
  type: 'custom',
  label: '自定义',
  properties: {
    description: '',
    state: 'normal'
  }
});

const customDynamicProps = computed(() => {
  const excludeKeys = ['description', 'state', 'fdWidth', 'fdHeight', 'fdStroke', 'fdFill', 'fdRadius', 'fdStrokeWidth', 'fdOpacity'];
  const result: Record<string, any> = {};
  if (formData.value && formData.value.properties) {
    Object.keys(formData.value.properties).forEach(key => {
      if (!excludeKeys.includes(key)) {
        result[key] = formData.value.properties[key];
      }
    });
  }
  return result;
});

watch(() => props.data, (newData) => {
  if (newData) {
    formData.value = {
      id: newData.id || '',
      type: newData.type || 'custom',
      label: newData.label || '自定义',
      properties: {
        description: '',
        state: 'normal',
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
.custom-panel {
  width: 100%;
}
</style>
