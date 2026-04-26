<template>
  <el-drawer
    v-model="drawerVisible"
    :title="title"
    :size="size"
    :direction="direction"
    :show-close="true"
    :before-close="handleBeforeClose"
    @close="handleClose"
  >
    <div class="drawer-content">
      <component
        v-if="currentPanel"
        :is="currentPanel"
        :data="currentData"
        :lf="lfInstance"
        @update="handleUpdate"
        @cancel="handleCancel"
      />
    </div>
  </el-drawer>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { ElMessage } from 'element-plus';

interface Props {
  modelValue: boolean;
  title?: string;
  size?: string;
  direction?: 'rtl' | 'ltr' | 'ttb' | 'btt';
  panel?: any;
  data?: any;
  lf?: any;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  title: '流程设置',
  size: '500px',
  direction: 'rtl',
  panel: null,
  data: () => ({}),
  lf: null
});

const emit = defineEmits(['update:modelValue', 'update', 'cancel']);

const drawerVisible = ref(props.modelValue);
const currentData = ref(props.data);
const lfInstance = ref(props.lf);
const currentPanel = ref(props.panel);

// 监听props.data变化，更新currentData
watch(() => props.data, (newData) => {
  if (newData) {
    currentData.value = { ...newData };
  }
}, { deep: true });

watch(() => props.modelValue, (newVal) => {
  drawerVisible.value = newVal;
  if (newVal) {
    currentData.value = props.data;
    lfInstance.value = props.lf;
    currentPanel.value = props.panel;
  }
});

watch(() => props.lf, (newLf) => {
  lfInstance.value = newLf;
});

watch(() => props.panel, (newPanel) => {
  currentPanel.value = newPanel;
});

const handleUpdate = (data: any) => {
  currentData.value = data;
  if (lfInstance.value) {
    const flowFields = ['name', 'display_name', 'key', 'version', 'expire_time', 'instance_url', 'instance_no_class', 'pre_interceptors', 'post_interceptors', 'formType', 'customFormConfig'];
    let hasChanges = false;
    flowFields.forEach(field => {
      if (data[field] !== undefined && data[field] !== lfInstance.value.graphModel[field]) {
        lfInstance.value.graphModel[field] = data[field];
        hasChanges = true;
      }
    });
    // 只有当有变化时才触发更新事件
    if (hasChanges) {
      const { eventCenter } = lfInstance.value.graphModel;
      eventCenter.emit('update:graphModel', lfInstance.value.graphModel);
    }
  }
  emit('update', data);
};

const handleCancel = () => {
  emit('cancel');
  drawerVisible.value = false;
  emit('update:modelValue', false);
};

const handleBeforeClose = (done: () => void) => {
  done();
};

const handleClose = () => {
  emit('update:modelValue', false);
};

// 暴露方法给父组件调用
defineExpose({
  open: (data?: any) => {
    if (data) {
      currentData.value = data;
    }
    drawerVisible.value = true;
    emit('update:modelValue', true);
  },
  close: () => {
    drawerVisible.value = false;
    emit('update:modelValue', false);
  },
  setData: (data: any) => {
    currentData.value = data;
  }
});
</script>

<style scoped>
.drawer-content {
  padding: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;
}
</style>