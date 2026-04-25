<template>
  <el-dialog
    v-model="visible"
    :title="title"
    :width="width + 'px'"
    :destroy-on-close="true"
    :show-close="false"
    @close="handleClose"
    ref="dialogRef"
    class="draggable-dialog"
    :modal-append-to-body="false"
    :append-to-body="true"
  >
    <template #header>
      <div class="dialog-header" @mousedown="handleMouseDown">
        <span class="dialog-title">{{ title }}</span>
        <el-icon class="dialog-close" @click="handleClose"><Close /></el-icon>
      </div>
    </template>
    <div v-if="customPanel" class="custom-panel">
      <component :is="customPanel" v-bind="panelData" @update:data="handleUpdateData" />
    </div>
    <div v-else-if="modalType === 'see'" class="see-panel">
      <pre>{{ JSON.stringify(graphData, null, 2) }}</pre>
    </div>
    <div v-else-if="modalType === 'import'" class="import-panel">
      <el-input
        v-model="importText"
        type="textarea"
        :rows="10"
        placeholder="请粘贴JSON数据"
      />
    </div>
    <div v-else-if="modalType === 'highlight'" class="highlight-panel">
      <el-form :model="highlightData" label-width="100px">
        <el-form-item label="高亮节点ID">
          <el-input v-model="highlightData.nodeId" placeholder="请输入节点ID" />
        </el-form-item>
        <el-form-item label="高亮类型">
          <el-select v-model="highlightData.state" placeholder="请选择">
            <el-option label="激活" value="active" />
            <el-option label="完成" value="history" />
            <el-option label="错误" value="error" />
          </el-select>
        </el-form-item>
      </el-form>
    </div>
    <div v-else-if="modalType === 'flow-settings'" class="flow-settings-panel">
      <el-form :model="flowSettingsData" label-width="120px">
        <el-form-item label="流程名称">
          <el-input v-model="flowSettingsData.name" placeholder="请输入流程名称" />
        </el-form-item>
        <el-form-item label="流程描述">
          <el-input v-model="flowSettingsData.description" type="textarea" placeholder="请输入流程描述" />
        </el-form-item>
        <el-form-item label="表单类型">
          <el-radio-group v-model="flowSettingsData.formType">
            <el-radio label="default">默认表单</el-radio>
            <el-radio label="custom">自定义表单</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="flowSettingsData.formType === 'custom'" label="自定义表单">
          <el-input v-model="flowSettingsData.customForm" type="textarea" placeholder="请输入自定义表单配置" />
        </el-form-item>
      </el-form>
    </div>
    <div v-else class="default-panel">
      <el-form :model="panelData" label-width="80px">
        <el-form-item label="节点名称">
          <el-input v-model="panelData.label" placeholder="请输入节点名称" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="panelData.description" type="textarea" placeholder="请输入节点描述" />
        </el-form-item>
        <el-form-item v-for="(value, key) in panelData.properties" :key="key" :label="key">
          <el-input v-model="panelData.properties[key]" :placeholder="`请输入${key}`" />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose">关闭</el-button>
        <el-button v-if="modalType === 'import'" type="primary" @click="handleImport">导入</el-button>
        <el-button v-else-if="modalType === 'highlight'" type="primary" @click="handleHighlight">设置高亮</el-button>
        <el-button v-else-if="modalType === 'see'" type="primary" @click="handleCopy">复制</el-button>
        <el-button v-else-if="modalType === 'flow-settings'" type="primary" @click="handleFlowSettingsSave">保存设置</el-button>
        <el-button v-else type="primary" @click="handleSave">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { Close, CopyDocument } from '@element-plus/icons-vue';
import { ElMessage, ElDialog } from 'element-plus';

const props = defineProps({
  title: {
    type: String,
    default: '节点属性'
  },
  width: {
    type: Number,
    default: 600
  }
});

const emit = defineEmits(['update:data', 'close']);

const visible = ref(false);
const panelData = ref({});
const customPanel = ref(null);
const modalType = ref('default');
const graphData = ref<any>({});
const importText = ref('');
const highlightData = ref({
  nodeId: '',
  state: 'active'
});
const flowSettingsData = ref({
  name: '',
  description: '',
  formType: 'default',
  customForm: ''
});
const dialogRef = ref<InstanceType<typeof ElDialog>>();
let lfInstance: any = null;

let isDragging = false;
let dialogLeft = 0;
let dialogTop = 0;
let startX = 0;
let startY = 0;

const show = (data: any) => {
  modalType.value = data.type || 'default';
  lfInstance = data.lf;
  
  if (data.type === 'see') {
    graphData.value = data.graphData || {};
  } else if (data.type === 'import') {
    importText.value = '';
  } else if (data.type === 'highlight') {
    highlightData.value = {
      nodeId: '',
      state: 'active'
    };
  } else if (data.type === 'flow-settings') {
    flowSettingsData.value = {
      name: '',
      description: '',
      formType: 'default',
      customForm: ''
    };
  } else {
    panelData.value = JSON.parse(JSON.stringify(data));
  }
  visible.value = true;
};

const open = (data: any, customPanelComp?: any) => {
  modalType.value = 'default';
  panelData.value = JSON.parse(JSON.stringify(data));
  customPanel.value = customPanelComp;
  visible.value = true;
};

const close = () => {
  visible.value = false;
  customPanel.value = null;
  modalType.value = 'default';
};

const handleClose = () => {
  close();
  emit('close');
};

const handleSave = () => {
  emit('update:data', panelData.value);
  close();
};

const handleUpdateData = (data: any) => {
  panelData.value = data;
};

const handleCopy = () => {
  const text = JSON.stringify(graphData.value, null, 2);
  navigator.clipboard.writeText(text).then(() => {
    ElMessage.success('数据已复制到剪贴板');
  }).catch(() => {
    ElMessage.error('复制失败');
  });
};

const handleImport = () => {
  try {
    const data = JSON.parse(importText.value);
    if (lfInstance) {
      lfInstance.render(data);
    }
    close();
  } catch (e) {
    ElMessage.error('JSON格式错误，请检查数据');
  }
};

const handleHighlight = () => {
  if (lfInstance && highlightData.value.nodeId) {
    const nodeModel = lfInstance.graphModel.getNodeModelById(highlightData.value.nodeId);
    if (nodeModel) {
      nodeModel.setProperties({
        state: highlightData.value.state
      });
    }
  }
  close();
};

const handleFlowSettingsSave = () => {
  // 保存流程设置
  emit('update:data', flowSettingsData.value);
  close();
};

const handleMouseDown = (e: MouseEvent) => {
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  
  // 直接获取对话框元素，不依赖复杂选择器
  const dialog = document.querySelector('.el-dialog') as HTMLElement;
  if (dialog) {
    const rect = dialog.getBoundingClientRect();
    dialogLeft = rect.left;
    dialogTop = rect.top;
  }
  
  // 添加事件监听器
  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseup', handleMouseUp);
  
  // 阻止默认行为，避免文本选择
  e.preventDefault();
};

const handleMouseMove = (e: MouseEvent) => {
  if (!isDragging) return;
  
  // 直接获取对话框元素
  const dialog = document.querySelector('.el-dialog') as HTMLElement;
  if (dialog) {
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    
    // 计算新位置
    const newLeft = dialogLeft + dx;
    const newTop = dialogTop + dy;
    
    // 设置对话框位置
    dialog.style.position = 'fixed';
    dialog.style.left = `${newLeft}px`;
    dialog.style.top = `${newTop}px`;
    dialog.style.margin = '0';
    dialog.style.transform = 'none';
    dialog.style.zIndex = '9999';
  }
};

const handleMouseUp = () => {
  isDragging = false;
  document.removeEventListener('mousemove', handleMouseMove);
  document.removeEventListener('mouseup', handleMouseUp);
};

defineExpose({
  show,
  open,
  close
});
</script>
<style scoped>
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.custom-panel {
  width: 100%;
}

.default-panel {
  width: 100%;
}

.see-panel {
  width: 100%;
}

.see-header {
  margin-bottom: 12px;
}

.see-panel pre {
  background: #f5f5f5;
  padding: 16px;
  border-radius: 4px;
  max-height: 400px;
  overflow: auto;
  font-size: 12px;
  line-height: 1.6;
}

.import-panel {
  width: 100%;
}

.highlight-panel {
  width: 100%;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: move;
  padding-right: 30px;
}

.dialog-title {
  font-weight: 500;
  font-size: 16px;
}

.dialog-close {
  cursor: pointer;
  font-size: 16px;
  color: #909399;
  transition: color 0.2s;
}

.dialog-close:hover {
  color: #409eff;
}

:deep(.el-dialog) {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  margin: 0;
  z-index: 9999;
}

.draggable-dialog :deep(.el-dialog__header) {
  cursor: move;
}

:deep(.el-dialog__header) {
  padding: 16px 20px;
  margin: 0;
  border-bottom: 1px solid #e4e7ed;
}

:deep(.el-dialog__body) {
  padding: 20px;
}

:deep(.el-dialog__footer) {
  padding: 16px 20px;
  border-top: 1px solid #e4e7ed;
}
</style>
