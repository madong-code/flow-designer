<script setup lang="ts">
import { ref } from 'vue';
import FlowDesigner from '../../packages/flow-designer-ep/src/index.vue';
import { ElMessage } from 'element-plus';

const value = ref({
  nodes: [
    {
      id: 'start_1',
      type: 'start',
      x: 200,
      y: 100,
      text: '开始'
    },
    {
      id: 'task_1',
      type: 'task',
      x: 400,
      y: 100,
      text: '用户任务'
    },
    {
      id: 'end_1',
      type: 'end',
      x: 600,
      y: 100,
      text: '结束'
    }
  ],
  edges: [
    {
      id: 'edge_1',
      type: 'transition',
      sourceNodeId: 'start_1',
      targetNodeId: 'task_1',
      text: '提交'
    },
    {
      id: 'edge_2',
      type: 'transition',
      sourceNodeId: 'task_1',
      targetNodeId: 'end_1',
      text: '完成'
    }
  ]
});

const onInit = (lf: any) => {
  console.log('Element Plus 版本 FlowDesigner 初始化完成', lf);
};

const onRender = (lf: any) => {
  console.log('Element Plus 版本渲染完成', lf);
};

const onSave = (data: any) => {
  console.log('Element Plus 版本保存数据', data);
  ElMessage.success('保存成功');
};
</script>

<template>
  <div style="width: 100%; height: 600px;">
    <FlowDesigner
      v-model="value"
      @on-init="onInit"
      @on-render="onRender"
      @on-save="onSave"
    />
  </div>
</template>