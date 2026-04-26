<template>
  <div class="default-panel">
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
    </el-form>
    <div v-if="hasCustomProps" class="custom-props">
      <el-divider content-position="left">自定义属性</el-divider>
      <el-form :model="formData" label-width="100px" size="small">
        <el-form-item v-for="(value, key) in customProperties" :key="key" :label="getPropertyLabel(String(key))">
          <el-input
            v-model="formData.properties[key]"
            :placeholder="`请输入${getPropertyLabel(String(key))}`"
            @change="handlePropsChange"
          />
        </el-form-item>
      </el-form>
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
  type: '',
  label: '',
  properties: {
    description: ''
  }
});

const excludeKeys = ['description', 'state', 'fdWidth', 'fdHeight', 'fdStroke', 'fdFill', 'fdRadius', 'fdStrokeWidth', 'fdOpacity'];

const customProperties = computed(() => {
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

const hasCustomProps = computed(() => Object.keys(customProperties.value).length > 0);

const propertyLabels: Record<string, string> = {
  assignee: '负责人',
  dueDate: '截止日期',
  priority: '优先级',
  formKey: '表单Key',
  taskType: '任务类型',
  customField: '自定义字段'
};

watch(() => props.data, (newData) => {
  if (newData) {
    formData.value = {
      id: newData.id || '',
      type: newData.type || '',
      label: newData.label || '',
      properties: {
        description: '',
        ...newData.properties
      }
    };
  }
}, { immediate: true, deep: true });

const getPropertyLabel = (key: string) => {
  return propertyLabels[key] || key;
};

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
.default-panel {
  width: 100%;
}

.custom-props {
  margin-top: 16px;
}
</style>
