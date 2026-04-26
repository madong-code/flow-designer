<template>
  <div class="home-pro">
    <div class="header">
      <h1>Flow Designer  v2 演示</h1>
      <div class="actions">
        <el-button type="primary" @click="saveFlow">保存流程</el-button>
        <el-button @click="clearFlow">清空</el-button>
        <el-button @click="toggleTheme">切换主题</el-button>
      </div>
    </div>
    <div class="content">
      <FlowDesigner
        ref="flowDesignerRef"
        v-model="flowData"
        :node-config="nodeConfig"
        :theme="theme"
        :dnd-panel="dndPanel"
        :control="control"
        :edge-click="handleEdge"
        :blank-contextmenu="handleContextmenu"
        :width="'800px'"
        :height="'600px'"
        @on-init="onInit"
        @on-save="onSave"
      />
    </div>
    
    <!-- 统一的自定义属性面板抽屉 -->
    <CustomDrawer
      v-model="drawerVisible"
      :title="drawerTitle"
      :panel="currentPanel"
      :form-items="currentFormItems"
      :data="currentNodeData"
      :lf="lfInstance"
      @update="handleDrawerUpdate"
      @save="handleDrawerSave"
      @cancel="handleDrawerCancel"
    />
    
    <!-- 外部自定义流程设置面板 -->
    <FlowSettingsDrawer
      v-model="flowSettingsVisible"
      title="流程设置"
      size="600px"
      :panel="ProcessPanel"
      :data="{ properties: flowSettingsData }"
      :lf="flowSettingsLf"
      @update="handleFlowSettingsUpdate"
      @cancel="flowSettingsVisible = false"
    />

  </div>
</template>
<script lang="ts" setup>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import FlowDesigner from '../../packages/flow-designer/src/index.vue';
import CustomDrawer from './common/CustomDrawer.vue';
import FlowSettingsDrawer from './common/FlowSettingsDrawer.vue';
import TaskPanel from './custom-panels/task-panel.vue';
import SubProcessPanel from './custom-panels/sub-process-panel.vue';
import DecisionPanel from './custom-panels/decision-panel.vue';
import ProcessPanel from './custom-panels/process-panel.vue';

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
        due_date: '2026-05-01',
        priority: 'high'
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
      id: 'subProcess',
      type: 'subProcess',
      x: 700,
      y: 150,
      label: '子流程'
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
      targetNodeId: 'subProcess',
      label: '拒绝'
    },
    {
      id: 'edge5',
      type: 'transition',
      sourceNodeId: 'task2',
      targetNodeId: 'end',
      label: '完成'
    },
    {
      id: 'edge6',
      type: 'transition',
      sourceNodeId: 'subProcess',
      targetNodeId: 'end',
      label: '完成'
    }
  ]
});

const theme = ref('default');
const lfInstance = ref<any>(null);
const flowDesignerRef = ref<any>(null);

// 外部自定义流程设置面板状态
const flowSettingsVisible = ref(false);
const flowSettingsData = ref<any>({});
const flowSettingsLf = ref<any>(null);

// 统一抽屉状态
const drawerVisible = ref(false);
const drawerTitle = ref('节点属性');
const currentNodeData = ref<any>({});
const currentPanel = ref<any>(null);
const currentFormItems = ref<any[]>([]);

// 抽屉配置映射
const drawerConfigMap: Record<string, { title: string; panel: any; formItems?: any[] }> = {
  task: {
    title: '任务节点属性',
    panel: TaskPanel
  },
  subProcess: {
    title: '子流程节点属性',
    panel: SubProcessPanel
  },
  decision: {
    title: '决策节点属性',
    panel: DecisionPanel
  }
};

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
    color: '#409eff'
  },
  {
    type: 'subProcess',
    label: '子流程',
    icon: 'node-subprocess',
    color: '#909399'
  },
  {
    type: 'decision',
    label: '判断',
    icon: 'node-decision',
    color: '#e6a23c'
  }
]);

// 控制按钮配置
const control = reactive([
  {
    key: 'download',
    iconClass: 'lf-control-download',
    title: '下载流程图',
    text: '下载',
    sort: 95,
    onClick: () => {
        if (lfInstance.value) {
          lfInstance.value.getSnapshot('flow-diagram', {
            fileType: 'png',
            backgroundColor: '#ffffff',
            padding: 40
          });
          ElMessage.success('流程图下载成功');
        }
      }
  }
]);

// 拖拽面板配置，参考旧版实现
const dndPanel = reactive([
  {
    type: 'subProcess',
    nodeClick: (e: any) => {
      openDrawer('subProcess', e.data);
    },
  },
  {
    type: 'custom',
    nodeClick: (e: any) => {
      console.log('自定义节点点击', e.data);
    },
  },
  {
    type: 'start',
    nodeClick: (e: any) => {
      console.log('开始节点点击', e.data);
    },
  },
  {
    type: 'task',
    nodeClick: (e: any) => {
      openDrawer('task', e.data);
    },
  },
  {
    type: 'decision',
    nodeClick: (e: any) => {
      openDrawer('decision', e.data);
    },
  },
  {
    type: 'end',
    nodeClick: (e: any) => {
      console.log('结束节点点击', e.data);
    },
  },
  {
    type: 'process',
    nodeClick: (e: any) => {
      console.log('流程设置点击', e.data);
      // 打开外部自定义流程设置面板
      flowSettingsVisible.value = true;
      flowSettingsData.value = e.data.properties;
      flowSettingsLf.value = e.data.lf;
    },
  }
]);

// 打开抽屉
const openDrawer = (type: string, data: any) => {
  const config = drawerConfigMap[type];
  if (config) {
    drawerTitle.value = config.title;
    currentPanel.value = config.panel;
    currentFormItems.value = config.formItems || [];
    // 转换LogicFlow节点数据为我们的格式
    const transformedData = {
      ...data,
      label: data.text?.value || data.text || data.label || '',
      properties: data.properties || {}
    };
    currentNodeData.value = transformedData;
    drawerVisible.value = true;
  }
};

// 初始化lf实例
const onInit = (lf: any) => {
  console.log('Flow Designer Pro 初始化完成', lf);
  lfInstance.value = lf;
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

// 边点击事件
const handleEdge = (e: any) => {
  console.log('边点击', e.data);
};

// 画布右键菜单事件
const handleContextmenu = (e: any) => {
  console.log('画布右键菜单', e.data);
  // 打开流程设置表单
  if (e.data) {
    console.log('打开流程设置表单', e.data);
    // 打开外部自定义流程设置面板
    flowSettingsVisible.value = true;
    flowSettingsData.value = e.data.properties;
    flowSettingsLf.value = e.data.lf;
  }
};

// 抽屉更新事件
const handleDrawerUpdate = (data: any) => {
  currentNodeData.value = data;
  // 数据更新逻辑已经在 CustomDrawer 中处理
  console.log('抽屉数据更新', data);
};

// 抽屉保存事件
const handleDrawerSave = () => {
  console.log('节点属性已保存', currentNodeData.value);
};

// 抽屉取消事件
const handleDrawerCancel = () => {
  drawerVisible.value = false;
};

// 流程设置更新事件
const handleFlowSettingsUpdate = (data: any) => {
  // 避免递归更新，只有当数据确实变化时才更新
  if (JSON.stringify(data) !== JSON.stringify(flowSettingsData.value)) {
    flowSettingsData.value = data;
    if (flowSettingsLf.value) {
      const flowFields = ['name', 'display_name', 'key', 'version', 'expire_time', 'instance_url', 'instance_no_class', 'pre_interceptors', 'post_interceptors', 'formType', 'customFormConfig'];
      flowFields.forEach(field => {
        if (data[field] !== undefined && data[field] !== flowSettingsLf.value.graphModel[field]) {
          flowSettingsLf.value.graphModel[field] = data[field];
        }
      });
    }
  }
};

// 流程设置保存事件
const handleFlowSettingsSave = () => {
  if (flowSettingsLf.value) {
    const flowFields = ['name', 'display_name', 'key', 'version', 'expire_time', 'instance_url', 'instance_no_class', 'pre_interceptors', 'post_interceptors', 'formType', 'customFormConfig'];
    let hasChanges = false;
    flowFields.forEach(field => {
      if (flowSettingsData.value[field] !== undefined && flowSettingsData.value[field] !== flowSettingsLf.value.graphModel[field]) {
        flowSettingsLf.value.graphModel[field] = flowSettingsData.value[field];
        hasChanges = true;
      }
    });
    // 只有当有变化时才触发更新事件
    if (hasChanges) {
      const { eventCenter } = flowSettingsLf.value.graphModel;
      eventCenter.emit('update:graphModel', flowSettingsLf.value.graphModel);
      ElMessage.success('流程设置保存成功');
    } else {
      ElMessage.info('流程设置未变更');
    }
  }
  flowSettingsVisible.value = false;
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
