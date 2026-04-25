<template>
  <el-drawer
    v-model="visible"
    :title="drawerTitle"
    :width="drawerWidth"
    :destroy-on-close="true"
    @close="handleClose"
  >
    <div v-if="customPanel && currentPanel" class="custom-panel">
      <component
        :is="currentPanel"
        v-bind="panelData"
        @update="handleCustomUpdate"
        @save="handleSave"
        @cancel="handleClose"
      />
    </div>
    <div v-else-if="panelData.type === 'flow-settings'" class="flow-settings-panel">
      <el-form :model="flowSettingsData" label-width="120px" class="flow-settings-form">
        <el-form-item label="流程名称">
          <el-input v-model="flowSettingsData.name" placeholder="请输入流程名称" />
        </el-form-item>
        <el-form-item label="显示名称">
          <el-input v-model="flowSettingsData.display_name" placeholder="请输入显示名称" />
        </el-form-item>
        <el-form-item label="过期时间">
          <el-input v-model="flowSettingsData.expire_time" placeholder="请输入过期时间" />
        </el-form-item>
        <el-form-item label="实例URL">
          <el-input v-model="flowSettingsData.instance_url" placeholder="请输入实例URL" />
        </el-form-item>
        <el-form-item label="实例无类">
          <el-input v-model="flowSettingsData.instance_no_class" placeholder="请输入实例无类" />
        </el-form-item>
        <el-form-item label="前置拦截器">
          <el-input v-model="flowSettingsData.pre_interceptors" type="textarea" :rows="3" placeholder="请输入前置拦截器" />
        </el-form-item>
        <el-form-item label="后置拦截器">
          <el-input v-model="flowSettingsData.post_interceptors" type="textarea" :rows="3" placeholder="请输入后置拦截器" />
        </el-form-item>
      </el-form>
    </div>
    <div v-else class="default-panel">
      <el-form :model="panelData" label-width="100px" class="node-form">
        <el-form-item label="节点ID">
          <el-input v-model="panelData.id" disabled />
        </el-form-item>
        <el-form-item label="节点类型">
          <el-input v-model="panelData.type" disabled />
        </el-form-item>
        <el-form-item label="节点名称">
          <el-input v-model="panelData.label" placeholder="请输入节点名称" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input
            v-model="panelData.properties.description"
            type="textarea"
            :rows="3"
            placeholder="请输入节点描述"
          />
        </el-form-item>
        <el-divider>自定义属性</el-divider>
        <el-form-item
          v-for="(value, key) in customProperties"
          :key="key"
          :label="getPropertyLabel(key)"
        >
          <el-input
            v-model="panelData.properties[key]"
            :placeholder="`请输入${getPropertyLabel(key)}`"
          />
        </el-form-item>
      </el-form>
    </div>
  </el-drawer>
</template>
<script lang="ts" setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: '节点属性'
  },
  width: {
    type: Number,
    default: 400
  }
});

const emit = defineEmits(['update:data', 'close']);

const visible = ref(false);
const panelData = ref<any>({});
const customPanel = ref<any>(null);
const drawerTitle = ref('节点属性');
const drawerWidth = ref(400);
const lfInstance = ref<any>(null);
const flowSettingsData = ref({
  name: '',
  display_name: '',
  expire_time: '',
  instance_url: '',
  instance_no_class: '',
  pre_interceptors: '',
  post_interceptors: ''
});

const currentPanel = computed(() => customPanel.value);

const customProperties = computed(() => {
  const excludeKeys = ['description', 'state'];
  const props: any = {};
  if (panelData.value && panelData.value.properties) {
    Object.keys(panelData.value.properties).forEach(key => {
      if (!excludeKeys.includes(key)) {
        props[key] = panelData.value.properties[key];
      }
    });
  }
  return props;
});

const getPropertyLabel = (key: string) => {
  const labels: any = {
    assignee: '负责人',
    dueDate: '截止日期',
    priority: '优先级',
    customField: '自定义字段'
  };
  return labels[key] || key;
};

// 存储 watch 句柄
const watchMap: any = {};

const show = (data: any, customPanelComp?: any) => {
  lfInstance.value = data.lf;
  
  if (data.type === 'flow-settings') {
    // 从 properties 中加载已有的流程设置（从 graphModel 传递过来）
    const properties = data.properties || {};
    flowSettingsData.value = {
      name: properties.name || '',
      display_name: properties.display_name || '',
      expire_time: properties.expire_time || '',
      instance_url: properties.instance_url || '',
      instance_no_class: properties.instance_no_class || '',
      pre_interceptors: properties.pre_interceptors || '',
      post_interceptors: properties.post_interceptors || ''
    };
    panelData.value = {
      type: 'flow-settings'
    };
    drawerTitle.value = '流程设置';
    
    // 设置流程设置的 watch
    const flowFields = ['name', 'display_name', 'expire_time', 'instance_url', 'instance_no_class', 'pre_interceptors', 'post_interceptors'];
    flowFields.forEach(field => {
      // 清除之前的 watch
      if (watchMap[field]) {
        watchMap[field]();
      }
      // 新增 watch
      watchMap[field] = watch(() => flowSettingsData.value[field as keyof typeof flowSettingsData.value], (n, o) => {
        if (lfInstance.value) {
          lfInstance.value.graphModel[field] = n;
          const { eventCenter } = lfInstance.value.graphModel;
          eventCenter.emit("update:graphModel", lfInstance.value.graphModel);
          emit('update:data', flowSettingsData.value);
        }
      }, { deep: true });
    });
  } else {
    // 初始化节点属性数据
    panelData.value = {
      id: data.id || '',
      type: data.type || '',
      label: data.label || '',
      properties: {
        description: '',
        ...(data.properties || {})
      }
    };
    customPanel.value = customPanelComp;
    drawerTitle.value = `节点属性 - ${data.label || ''}`;
    
    // 设置节点属性的 watch
    const nodeFields = ['label'];
    nodeFields.forEach(field => {
      if (watchMap[field]) {
        watchMap[field]();
      }
      watchMap[field] = watch(() => panelData.value[field], (n, o) => {
        if (lfInstance.value && panelData.value.id) {
          const nodeModel = lfInstance.value.graphModel.getNodeModelById(panelData.value.id);
          if (nodeModel) {
            if (field === 'label' && nodeModel.text) {
              nodeModel.text.value = n;
            }
          }
          emit('update:data', panelData.value);
        }
      }, { deep: true });
    });
    
    // 设置节点自定义属性的 watch
    const customFields = ['description', 'assignee', 'dueDate', 'priority', 'customField'];
    customFields.forEach(field => {
      if (watchMap[`prop_${field}`]) {
        watchMap[`prop_${field}`]();
      }
      watchMap[`prop_${field}`] = watch(() => panelData.value.properties[field], (n, o) => {
        if (lfInstance.value && panelData.value.id) {
          const nodeModel = lfInstance.value.graphModel.getNodeModelById(panelData.value.id);
          if (nodeModel) {
            nodeModel.setProperties(panelData.value.properties);
          }
          emit('update:data', panelData.value);
        }
      }, { deep: true });
    });
  }
  
  visible.value = true;
};

const open = (data: any, customPanelComp?: any) => {
  show(data, customPanelComp);
};

const close = () => {
  visible.value = false;
  customPanel.value = null;
  lfInstance.value = null;
};

const handleClose = () => {
  close();
  emit('close');
};

const handleSave = () => {
  // 保留 handleSave 方法用于自定义面板
  if (panelData.value.type === 'flow-settings') {
    if (lfInstance.value) {
      const flowFields = ['name', 'display_name', 'expire_time', 'instance_url', 'instance_no_class', 'pre_interceptors', 'post_interceptors'];
      flowFields.forEach(field => {
        if (flowSettingsData.value[field] !== undefined) {
          lfInstance.value.graphModel[field] = flowSettingsData.value[field];
        }
      });
      const { eventCenter } = lfInstance.value.graphModel;
      eventCenter.emit("update:graphModel", lfInstance.value.graphModel);
    }
    emit('update:data', flowSettingsData.value);
  } else {
    if (lfInstance.value && panelData.value.id) {
      const nodeModel = lfInstance.value.graphModel.getNodeModelById(panelData.value.id);
      if (nodeModel) {
        if (nodeModel.text) {
          nodeModel.text.value = panelData.value.label;
        }
        nodeModel.setProperties(panelData.value.properties);
      }
    }
    emit('update:data', panelData.value);
  }
  close();
};

const handleCustomUpdate = (data: any) => {
  panelData.value = { ...panelData.value, ...data };
};

defineExpose({
  show,
  open,
  close
});
</script>
<style scoped>
.custom-panel {
  width: 100%;
  padding: 16px;
}

.default-panel {
  width: 100%;
  padding: 16px;
}

.flow-settings-panel {
  width: 100%;
  padding: 16px;
}

.flow-settings-form {
  padding: 0 8px;
}

.node-form {
  padding: 0 8px;
}

:deep(.el-divider) {
  margin: 16px 0;
}

:deep(.el-form-item__label) {
  font-weight: 500;
}
</style>
