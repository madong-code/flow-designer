<template>
  <el-drawer
    v-model="visible"
    :title="drawerTitle"
    :width="props.width"
    :destroy-on-close="true"
    @close="handleClose"
  >
    <div v-if="mode === 'external' && externalPanel" class="external-panel">
      <component
        :is="externalPanel"
        :data="panelData"
        :lf="lfInstance"
        @update="handleCustomUpdate"
        @save="handleSave"
        @cancel="handleClose"
      />
    </div>
    <div v-else-if="panelType === 'flow-settings'" class="flow-settings-container">
      <FlowSettingsPanel
        ref="flowSettingsPanelRef"
        :data="panelData"
        :lf="lfInstance"
        @update="handleFlowSettingsUpdate"
        @close="handleClose"
        @save="handleFlowSettingsSave"
      />
    </div>
    <div v-else class="build-in-panel">
      <component
        :is="currentPanelComponent"
        v-if="currentPanelComponent"
        :data="panelData"
        :lf="lfInstance"
        @update="handleBuildInUpdate"
        @close="handleClose"
        @save="handleSave"
      />
    </div>
  </el-drawer>
</template>
<script lang="ts" setup>
import { ref, computed, watch, shallowRef } from 'vue';
import { getPanelComponent, FlowSettingsPanel } from './property-panel';
import { PropertyPanelMode, PropertyPanelType } from './property-panel/types';

const props = defineProps({
  title: {
    type: String,
    default: '节点属性'
  },
  width: {
    type: [String, Number],
    default: 400
  }
});

const emit = defineEmits(['update:data', 'close']);

const visible = ref(false);
const panelData = ref<any>({});
const panelType = ref(PropertyPanelType.DEFAULT);
const mode = ref(PropertyPanelMode.BUILD_IN);
const externalPanel = ref<any>(null);
const drawerTitle = ref('节点属性');
const lfInstance = ref<any>(null);
const flowSettingsPanelRef = ref<any>(null);

const currentPanelComponent = computed(() => {
  if (mode.value === PropertyPanelMode.EXTERNAL) {
    return null;
  }
  if (panelType.value === PropertyPanelType.FLOW_SETTINGS) {
    return null;
  }
  return getPanelComponent(panelType.value);
});

const show = (data: any, customPanel?: any, panelMode?: string) => {
  lfInstance.value = data.lf;

  if (data.type === 'flow-settings') {
    panelType.value = PropertyPanelType.FLOW_SETTINGS;
    panelData.value = {
      type: 'flow-settings',
      properties: data.properties || {}
    };
    drawerTitle.value = '流程设置';
    
    // 检查是否使用外部自定义面板
    if (panelMode === PropertyPanelMode.EXTERNAL && customPanel) {
      mode.value = PropertyPanelMode.EXTERNAL;
      externalPanel.value = customPanel;
    } else {
      mode.value = PropertyPanelMode.BUILD_IN;
      externalPanel.value = null;
    }
  } else {
    panelType.value = data.type || PropertyPanelType.DEFAULT;
    panelData.value = {
      id: data.id || '',
      type: data.type || '',
      label: data.label || '',
      properties: {
        ...data.properties || {}
      }
    };
    drawerTitle.value = `节点属性 - ${data.label || ''}`;

    if (panelMode === PropertyPanelMode.EXTERNAL && customPanel) {
      mode.value = PropertyPanelMode.EXTERNAL;
      externalPanel.value = customPanel;
    } else {
      mode.value = PropertyPanelMode.BUILD_IN;
      externalPanel.value = null;
    }
  }

  visible.value = true;
};

const open = (data: any, customPanel?: any, panelMode?: string) => {
  show(data, customPanel, panelMode);
};

const close = () => {
  visible.value = false;
  externalPanel.value = null;
  lfInstance.value = null;
};

const handleClose = () => {
  close();
  emit('close');
};

const handleBuildInUpdate = (data: any) => {
  panelData.value = data;
  if (lfInstance.value && panelData.value.id) {
    const nodeModel = lfInstance.value.graphModel.getNodeModelById(panelData.value.id);
    if (nodeModel) {
      if (nodeModel.text && data.label !== undefined) {
        nodeModel.text.value = data.label;
      }
      nodeModel.setProperties(data.properties || {});
    }
  }
  emit('update:data', panelData.value);
};

const handleCustomUpdate = (data: any) => {
  panelData.value = { ...panelData.value, ...data };
  if (lfInstance.value && panelData.value.id) {
    const nodeModel = lfInstance.value.graphModel.getNodeModelById(panelData.value.id);
    if (nodeModel) {
      if (nodeModel.text && data.label !== undefined) {
        nodeModel.text.value = data.label;
      }
      nodeModel.setProperties(data.properties || {});
    }
  }
  emit('update:data', panelData.value);
};

const handleSave = () => {
  if (panelType.value === PropertyPanelType.FLOW_SETTINGS) {
    handleFlowSettingsSave();
    return;
  }

  if (lfInstance.value && panelData.value.id) {
    const nodeModel = lfInstance.value.graphModel.getNodeModelById(panelData.value.id);
    if (nodeModel) {
      if (nodeModel.text) {
        nodeModel.text.value = panelData.value.label;
      }
      nodeModel.setProperties(panelData.value.properties || {});
    }
  }
  emit('update:data', panelData.value);
  close();
};

const handleFlowSettingsUpdate = (data: any) => {
  // 避免循环更新，只更新lfInstance中的数据，不更新panelData
  if (lfInstance.value) {
    const flowFields = ['name', 'display_name', 'key', 'version', 'expire_time', 'instance_url', 'instance_no_class', 'pre_interceptors', 'post_interceptors', 'formType', 'customFormConfig'];
    flowFields.forEach(field => {
      if (data[field] !== undefined) {
        lfInstance.value.graphModel[field] = data[field];
      }
    });
  }
  emit('update:data', { ...panelData.value, properties: data });
};

const handleFlowSettingsSave = () => {
  if (lfInstance.value && flowSettingsPanelRef.value) {
    const flowData = flowSettingsPanelRef.value.flowData;
    const flowFields = ['name', 'display_name', 'key', 'version', 'expire_time', 'instance_url', 'instance_no_class', 'pre_interceptors', 'post_interceptors', 'formType', 'customFormConfig'];
    flowFields.forEach(field => {
      if (flowData[field] !== undefined) {
        lfInstance.value.graphModel[field] = flowData[field];
      }
    });
    const { eventCenter } = lfInstance.value.graphModel;
    eventCenter.emit("update:graphModel", lfInstance.value.graphModel);
  }
  emit('update:data', panelData.value);
  close();
};

defineExpose({
  show,
  open,
  close
});
</script>
<style scoped>
.external-panel {
  width: 100%;
  padding: 16px;
}

.build-in-panel {
  width: 100%;
  padding: 16px;
}

.flow-settings-container {
  width: 100%;
  padding: 16px;
}
</style>
