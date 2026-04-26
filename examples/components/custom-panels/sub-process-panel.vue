<template>
  <div class="custom-subprocess-panel">
    <div class="panel-content">
      <div class="panel-header">
        <span>子流程节点属性</span>
      </div>
      <el-form :model="form" label-width="100px" size="small">
        <el-form-item label="节点名称">
          <el-input v-model="form.label" placeholder="请输入子流程名称" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="流程Key">
          <el-input v-model="form.sub_process_key" placeholder="请输入子流程Key" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="版本">
          <el-input v-model="form.sub_process_version" placeholder="请输入子流程版本" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="调用类型">
          <el-select v-model="form.call_activity_type" placeholder="请选择调用类型" @change="handleAutoSave">
            <el-option label="同步" value="sync" />
            <el-option label="异步" value="async" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="描述">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入子流程描述"
            @change="handleAutoSave"
          />
        </el-form-item>
        
        <el-divider content-position="left">参数配置</el-divider>
        
        <el-form-item label="输入参数">
          <el-input
            v-model="form.input_parameters"
            type="textarea"
            :rows="2"
            placeholder="请输入输入参数（JSON格式）"
            @change="handleAutoSave"
          />
        </el-form-item>
        
        <el-form-item label="输出参数">
          <el-input
            v-model="form.output_parameters"
            type="textarea"
            :rows="2"
            placeholder="请输入输出参数（JSON格式）"
            @change="handleAutoSave"
          />
        </el-form-item>
        
        <el-divider content-position="left">高级配置</el-divider>
        
        <el-form-item label="是否禁用">
          <el-switch v-model="form.disabled" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="超时时间">
          <el-input v-model="form.timeout" placeholder="请输入超时时间（秒）" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="错误处理">
          <el-select v-model="form.error_handling" placeholder="请选择错误处理方式" @change="handleAutoSave">
            <el-option label="继续执行" value="continue" />
            <el-option label="终止流程" value="terminate" />
            <el-option label="抛出异常" value="throw" />
          </el-select>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';

interface Props {
  data: any;
  lf: any;
}

const props = defineProps<Props>();

const emit = defineEmits(['update', 'save', 'cancel']);

const form = ref({
  label: '',
  sub_process_key: '',
  sub_process_version: '',
  call_activity_type: 'sync',
  description: '',
  input_parameters: '',
  output_parameters: '',
  disabled: false,
  timeout: '',
  error_handling: 'continue'
});

watch(() => props.data, (newData) => {
  if (newData) {
    form.value = {
      label: newData.label || '',
      sub_process_key: newData.properties?.sub_process_key || '',
      sub_process_version: newData.properties?.sub_process_version || '',
      call_activity_type: newData.properties?.call_activity_type || 'sync',
      description: newData.properties?.description || '',
      input_parameters: newData.properties?.input_parameters || '',
      output_parameters: newData.properties?.output_parameters || '',
      disabled: newData.properties?.disabled ?? false,
      timeout: newData.properties?.timeout || '',
      error_handling: newData.properties?.error_handling || 'continue'
    };
  }
}, { immediate: true, deep: true });

const handleAutoSave = () => {
  const updatedData = {
    ...props.data,
    label: form.value.label,
    properties: {
      ...props.data.properties,
      sub_process_key: form.value.sub_process_key,
      sub_process_version: form.value.sub_process_version,
      call_activity_type: form.value.call_activity_type,
      description: form.value.description,
      input_parameters: form.value.input_parameters,
      output_parameters: form.value.output_parameters,
      disabled: form.value.disabled,
      timeout: form.value.timeout,
      error_handling: form.value.error_handling
    }
  };
  
  emit('update', updatedData);
};

const handleSave = () => {
  handleAutoSave();
  emit('save');
};
</script>

<style scoped>
.custom-subprocess-panel {
  padding: 0;
  max-height: 600px;
  overflow-y: auto;
}

.panel-content {
  padding: 16px;
}

.panel-header {
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e4e7ed;
}

.panel-header span {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

:deep(.el-divider) {
  margin: 16px 0;
}

:deep(.el-card) {
  border: none !important;
  box-shadow: none !important;
}
</style>
