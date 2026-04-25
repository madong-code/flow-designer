<template>
  <div class="home-pro">
    <div class="header">
      <h1>Flow Designer Pro 演示</h1>
      <div class="actions">
        <el-button type="primary" @click="saveFlow">保存流程</el-button>
        <el-button @click="clearFlow">清空</el-button>
        <el-button @click="toggleTheme">切换主题</el-button>
      </div>
    </div>
    <div class="content">
      <FlowDesigner
        v-model="flowData"
        :node-config="nodeConfig"
        :theme="theme"
        @on-init="onInit"
        @on-save="onSave"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import FlowDesigner from '../../packages/flow-designer-pro/src/index.vue';
import CustomTaskPanel from './CustomTaskPanel.vue';

const flowData = ref({
  nodes: [
    {
      id: 'start',
      type: 'start',
      x: 100,
      y: 100,
      label: '开始'
    },
    {
      id: 'task1',
      type: 'task',
      x: 300,
      y: 100,
      label: '任务1',
      properties: {
        assignee: '张三',
        dueDate: '2026-05-01'
      }
    },
    {
      id: 'decision',
      type: 'decision',
      x: 500,
      y: 100,
      label: '审批'
    },
    {
      id: 'task2',
      type: 'task',
      x: 700,
      y: 50,
      label: '任务2'
    },
    {
      id: 'end',
      type: 'end',
      x: 900,
      y: 100,
      label: '结束'
    }
  ],
  edges: [
    {
      id: 'edge1',
      type: 'transition',
      sourceNodeId: 'start',
      targetNodeId: 'task1',
      label: '开始'
    },
    {
      id: 'edge2',
      type: 'transition',
      sourceNodeId: 'task1',
      targetNodeId: 'decision',
      label: '完成'
    },
    {
      id: 'edge3',
      type: 'transition',
      sourceNodeId: 'decision',
      targetNodeId: 'task2',
      label: '通过'
    },
    {
      id: 'edge4',
      type: 'transition',
      sourceNodeId: 'decision',
      targetNodeId: 'end',
      label: '拒绝'
    },
    {
      id: 'edge5',
      type: 'transition',
      sourceNodeId: 'task2',
      targetNodeId: 'end',
      label: '完成'
    }
  ]
});

const theme = ref('default');

const nodeConfig = reactive([
  {
    type: 'custom',
    label: '自定义节点',
    icon: 'node-custom',
    color: '#909399',
    properties: {
      customField: '默认值'
    }
  },
  {
    type: 'task',
    label: '任务节点',
    icon: 'node-task',
    color: '#409eff',
    customPanel: CustomTaskPanel
  }
]);

const onInit = (lf: any) => {
  console.log('Flow Designer Pro 初始化完成', lf);
};

const onSave = (data: any) => {
  console.log('保存流程数据', data);
  ElMessage.success('流程保存成功');
};

const saveFlow = () => {
  console.log('保存流程', flowData.value);
  ElMessage.success('流程保存成功');
};

const clearFlow = () => {
  flowData.value = { nodes: [], edges: [] };
  ElMessage.info('流程已清空');
};

const toggleTheme = () => {
  theme.value = theme.value === 'default' ? 'dark' : 'default';
  ElMessage.info(`主题已切换为 ${theme.value}`);
};
</script>
<style scoped>
.home-pro {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background-color: #ffffff;
  border-bottom: 1px solid #e4e7ed;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.header h1 {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.actions {
  display: flex;
  gap: 12px;
}

.content {
  flex: 1;
  position: relative;
  overflow: hidden;
}
</style>