<template>
  <div class="task-panel">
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
      <el-divider content-position="left">业务属性</el-divider>
      <el-form-item label="负责人">
        <el-input v-model="formData.properties.assignee" placeholder="请输入负责人" @change="handlePropsChange" />
      </el-form-item>
      <el-form-item label="截止日期">
        <el-date-picker
          v-model="formData.properties.dueDate"
          type="date"
          placeholder="选择日期"
          value-format="YYYY-MM-DD"
          @change="handlePropsChange"
        />
      </el-form-item>
      <el-form-item label="优先级">
        <el-select v-model="formData.properties.priority" placeholder="请选择优先级" @change="handlePropsChange">
          <el-option label="低" value="low" />
          <el-option label="中" value="medium" />
          <el-option label="高" value="high" />
        </el-select>
      </el-form-item>
      <el-form-item label="表单Key">
        <el-input v-model="formData.properties.formKey" placeholder="请输入表单Key" @change="handlePropsChange" />
      </el-form-item>
      <el-form-item label="任务类型">
        <el-select v-model="formData.properties.taskType" placeholder="请选择任务类型" @change="handlePropsChange">
          <el-option label="用户任务" value="userTask" />
          <el-option label="脚本任务" value="scriptTask" />
          <el-option label="服务任务" value="serviceTask" />
          <el-option label="接收任务" value="receiveTask" />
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
  type: 'task',
  label: '用户任务',
  properties: {
    description: '',
    state: 'normal',
    assignee: '',
    dueDate: '',
    priority: 'medium',
    formKey: '',
    taskType: 'userTask'
  }
});

watch(() => props.data, (newData) => {
  if (newData) {
    formData.value = {
      id: newData.id || '',
      type: newData.type || 'task',
      label: newData.label || '用户任务',
      properties: {
        description: '',
        state: 'normal',
        assignee: '',
        dueDate: '',
        priority: 'medium',
        formKey: '',
        taskType: 'userTask',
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
.task-panel {
  width: 100%;
}
</style>
