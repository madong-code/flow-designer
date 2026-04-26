<template>
  <div class="end-panel">
    <el-form :model="formData" label-width="100px" size="small">
      <el-form-item label="节点ID">
        <el-input v-model="formData.id" disabled />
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
      <el-form-item label="结束类型">
        <el-select v-model="formData.properties.endType" placeholder="请选择" @change="handlePropsChange">
          <el-option label="正常结束" value="normal" />
          <el-option label="异常结束" value="error" />
          <el-option label="取消" value="cancel" />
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
  type: 'end',
  label: '结束',
  properties: {
    description: '',
    state: 'normal',
    endType: 'normal'
  }
});

watch(() => props.data, (newData) => {
  if (newData) {
    formData.value = {
      id: newData.id || '',
      type: newData.type || 'end',
      label: newData.label || '结束',
      properties: {
        description: '',
        state: 'normal',
        endType: 'normal',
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
.end-panel {
  width: 100%;
}
</style>
