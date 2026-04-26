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
        @save="handleSave"
        @cancel="handleCancel"
      />
      <template v-else-if="formItems && formItems.length > 0">
        <el-form :model="formData" :label-width="labelWidth" size="default">
          <el-form-item label="节点名称">
            <el-input v-model="formData.label" placeholder="请输入节点名称" @blur="handleAutoSave" />
          </el-form-item>
          
          <el-form-item
            v-for="(item, index) in formItems"
            :key="index"
            :label="item.label"
          >
            <component
              :is="getComponentType(item.component)"
              v-model="formData[item.name]"
              v-bind="getComponentProps(item)"
              @change="handleAutoSave"
            >
              <template v-if="item.component === 'Select' && item.options">
                <el-option
                  v-for="(option, optIndex) in item.options"
                  :key="optIndex"
                  :label="option.label"
                  :value="option.value"
                />
              </template>
            </component>
          </el-form-item>
        </el-form>
        
        <div class="drawer-footer">
          <el-button @click="handleCancel">取消</el-button>
          <el-button type="primary" @click="handleSave">确定</el-button>
        </div>
      </template>
    </div>
  </el-drawer>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { ElMessage } from 'element-plus';

interface FormItem {
  name: string;
  label: string;
  component: string;
  options?: Array<{ label: string; value: any }>;
  props?: Record<string, any>;
}

interface Props {
  modelValue: boolean;
  title?: string;
  size?: string;
  direction?: 'rtl' | 'ltr' | 'ttb' | 'btt';
  labelWidth?: string;
  panel?: any;
  formItems?: FormItem[];
  data?: any;
  lf?: any;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  title: '节点属性',
  size: '500px',
  direction: 'rtl',
  labelWidth: '100px',
  panel: null,
  formItems: () => [],
  data: () => ({}),
  lf: null
});

const emit = defineEmits(['update:modelValue', 'update', 'save', 'cancel']);

const drawerVisible = ref(props.modelValue);
const currentData = ref(props.data);
const lfInstance = ref(props.lf);
const currentPanel = computed(() => props.panel);

const formData = ref<Record<string, any>>({});

watch(() => props.modelValue, (newVal) => {
  drawerVisible.value = newVal;
  if (newVal) {
    currentData.value = props.data;
    lfInstance.value = props.lf;
    initFormData();
  }
});

watch(() => props.data, (newData) => {
  if (newData) {
    currentData.value = { ...newData };
    if (drawerVisible.value) {
      initFormData();
    }
  }
}, { deep: true });

watch(() => props.lf, (newLf) => {
  lfInstance.value = newLf;
});

const initFormData = () => {
  const data = currentData.value || {};
  formData.value = {
    label: data.label || '',
    ...(data.properties || {})
  };
  
  if (props.formItems && props.formItems.length > 0) {
    props.formItems.forEach((item: FormItem) => {
      if (formData.value[item.name] === undefined) {
        formData.value[item.name] = '';
      }
    });
  }
};

const getComponentType = (component: string) => {
  const componentMap: Record<string, string> = {
    'Input': 'el-input',
    'Select': 'el-select',
    'DatePicker': 'el-date-picker',
    'InputNumber': 'el-input-number',
    'Switch': 'el-switch',
    'Checkbox': 'el-checkbox',
    'CheckboxGroup': 'el-checkbox-group',
    'Radio': 'el-radio',
    'RadioGroup': 'el-radio-group',
    'Textarea': 'el-input',
    'Slider': 'el-slider'
  };
  return componentMap[component] || 'el-input';
};

const getComponentProps = (item: FormItem) => {
  const defaultProps: Record<string, any> = {};
  
  switch (item.component) {
    case 'Input':
    case 'Textarea':
      defaultProps.type = 'textarea';
      defaultProps.rows = 3;
      break;
    case 'DatePicker':
      defaultProps.type = 'date';
      defaultProps['value-format'] = 'YYYY-MM-DD';
      break;
    case 'InputNumber':
      defaultProps.min = 0;
      defaultProps.step = 1;
      break;
    case 'Slider':
      defaultProps['show-input'] = true;
      defaultProps.min = 0;
      defaultProps.max = 100;
      break;
  }
  
  return { ...defaultProps, ...item.props };
};

const handleUpdate = (data: any) => {
  currentData.value = data;
  if (lfInstance.value && data.id) {
    const nodeModel = lfInstance.value.graphModel.getNodeModelById(data.id);
    if (nodeModel) {
      if (nodeModel.text && data.label !== undefined) {
        nodeModel.text.value = data.label;
      }
      nodeModel.setProperties(data.properties || {});
    }
  }
  emit('update', data);
};

const handleAutoSave = () => {
  const updatedData = {
    ...currentData.value,
    label: formData.value.label,
    properties: {
      ...currentData.value.properties,
      ...formData.value
    }
  };
  
  if (lfInstance.value && updatedData.id) {
    const nodeModel = lfInstance.value.graphModel.getNodeModelById(updatedData.id);
    if (nodeModel) {
      if (nodeModel.text && updatedData.label !== undefined) {
        nodeModel.text.value = updatedData.label;
      }
      nodeModel.setProperties(updatedData.properties || {});
    }
  }
  
  emit('update', updatedData);
};

const handleSave = () => {
  handleAutoSave();
  emit('save');
  drawerVisible.value = false;
  emit('update:modelValue', false);
  ElMessage.success('保存成功');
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
      initFormData();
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
    initFormData();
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

.drawer-footer {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e4e7ed;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

:deep(.el-form-item) {
  margin-bottom: 18px;
}

:deep(.el-divider) {
  margin: 16px 0;
}
</style>
