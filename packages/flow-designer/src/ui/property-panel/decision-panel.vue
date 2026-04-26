<template>
  <div class="decision-panel">
    <el-form :model="formData" label-width="100px" size="small">
      <el-form-item label="节点ID">
        <el-input v-model="formData.id" disabled />
      </el-form-item>
      <el-form-item label="节点类型">
        <el-input v-model="formData.type" disabled />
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
    <el-divider content-position="left">条件配置</el-divider>
    <div class="conditions-list">
      <div v-for="(condition, index) in formData.properties.conditions" :key="condition.id" class="condition-item">
        <el-card shadow="never" class="condition-card">
          <template #header>
            <div class="condition-header">
              <span>条件 {{ index + 1 }}</span>
              <el-button type="danger" size="small" text @click="removeCondition(index)">删除</el-button>
            </div>
          </template>
          <el-form :model="condition" label-width="80px" size="small">
            <el-form-item label="条件名称">
              <el-input v-model="condition.name" placeholder="请输入条件名称" @change="updateCondition(index, condition)" />
            </el-form-item>
            <el-form-item label="表达式">
              <el-input
                v-model="condition.expression"
                type="textarea"
                :rows="2"
                placeholder="请输入条件表达式，如: amount > 100"
                @change="updateCondition(index, condition)"
              />
            </el-form-item>
            <el-form-item label="目标节点">
              <el-select v-model="condition.targetNode" placeholder="请选择目标节点" clearable @change="updateCondition(index, condition)">
                <el-option v-for="node in availableNodes" :key="node.id" :label="node.label || node.id" :value="node.id" />
              </el-select>
            </el-form-item>
          </el-form>
        </el-card>
      </div>
      <el-button type="primary" plain size="small" class="add-condition-btn" @click="addCondition">
        添加条件
      </el-button>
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
  type: 'decision',
  properties: {
    description: '',
    state: 'normal',
    conditions: []
  }
});

const availableNodes = computed(() => {
  if (!props.lf) return [];
  const graphData = props.lf.getGraphData();
  return graphData.nodes.filter((node: any) => node.id !== formData.value.id);
});

watch(() => props.data, (newData) => {
  if (newData) {
    const conditions = newData.properties?.conditions || [];
    formData.value = {
      id: newData.id || '',
      type: newData.type || 'decision',
      properties: {
        description: '',
        state: 'normal',
        conditions: conditions.map((c: any) => ({ ...c })),
        ...newData.properties
      }
    };
  }
}, { immediate: true, deep: true });

const addCondition = () => {
  const newCondition = {
    id: `cond_${Date.now()}`,
    name: `条件${formData.value.properties.conditions.length + 1}`,
    expression: '',
    targetNode: ''
  };
  formData.value.properties.conditions.push(newCondition);
  handlePropsChange();
};

const removeCondition = (index: number) => {
  formData.value.properties.conditions.splice(index, 1);
  handlePropsChange();
};

const updateCondition = (index: number, condition: any) => {
  formData.value.properties.conditions[index] = { ...condition };
  handlePropsChange();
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
.decision-panel {
  width: 100%;
}

.conditions-list {
  margin-top: 8px;
}

.condition-item {
  margin-bottom: 12px;
}

.condition-card {
  border: 1px solid #e4e7ed;
}

.condition-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.add-condition-btn {
  width: 100%;
  margin-top: 8px;
}
</style>
