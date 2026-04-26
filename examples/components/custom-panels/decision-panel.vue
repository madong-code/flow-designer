<template>
  <div class="custom-decision-panel">
    <div class="panel-content">
      <div class="panel-header">
        <span>判断节点属性</span>
      </div>
      
      <el-form :model="form" label-width="100px" size="small">
        <el-form-item label="节点名称">
          <el-input v-model="form.label" placeholder="请输入判断节点名称" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="描述">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入判断节点描述"
            @change="handleAutoSave"
          />
        </el-form-item>
        
        <el-divider content-position="left">条件配置</el-divider>
        
        <div v-for="(condition, index) in form.conditions" :key="condition.id" class="condition-item">
          <div class="condition-card">
            <div class="condition-header">
              <span>条件 {{ index + 1 }}</span>
              <el-button type="danger" size="small" text @click="removeCondition(index)">删除</el-button>
            </div>
            <el-form :model="condition" label-width="80px" size="small">
              <el-form-item label="条件名称">
                <el-input v-model="condition.name" placeholder="请输入条件名称" @change="handleAutoSave" />
              </el-form-item>
              <el-form-item label="表达式">
                <el-input
                  v-model="condition.expression"
                  type="textarea"
                  :rows="2"
                  placeholder="请输入条件表达式，如: amount > 100"
                  @change="handleAutoSave"
                />
              </el-form-item>
              <el-form-item label="目标节点">
                <el-input v-model="condition.target_node" placeholder="请输入目标节点ID" @change="handleAutoSave" />
              </el-form-item>
            </el-form>
          </div>
        </div>
        
        <el-button type="primary" plain size="small" class="add-condition-btn" @click="addCondition">
          添加条件
        </el-button>
        
        <el-divider content-position="left">高级配置</el-divider>
        
        <el-form-item label="默认分支">
          <el-input v-model="form.default_branch" placeholder="请输入默认分支目标节点ID" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="是否禁用">
          <el-switch v-model="form.disabled" @change="handleAutoSave" />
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
  description: '',
  conditions: [] as Array<{
    id: string;
    name: string;
    expression: string;
    target_node: string;
  }>,
  default_branch: '',
  disabled: false
});

watch(() => props.data, (newData) => {
  if (newData) {
    form.value = {
      label: newData.label || '',
      description: newData.properties?.description || '',
      conditions: newData.properties?.conditions || [
        {
          id: `cond_${Date.now()}_1`,
          name: '条件1',
          expression: '',
          target_node: ''
        }
      ],
      default_branch: newData.properties?.default_branch || '',
      disabled: newData.properties?.disabled ?? false
    };
  }
}, { immediate: true, deep: true });

const addCondition = () => {
  form.value.conditions.push({
    id: `cond_${Date.now()}`,
    name: `条件${form.value.conditions.length + 1}`,
    expression: '',
    target_node: ''
  });
};

const handleAutoSave = () => {
  const updatedData = {
    ...props.data,
    label: form.value.label,
    properties: {
      ...props.data.properties,
      description: form.value.description,
      conditions: form.value.conditions,
      default_branch: form.value.default_branch,
      disabled: form.value.disabled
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
.custom-decision-panel {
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

.condition-item {
  margin-bottom: 12px;
}

.condition-card {
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 12px;
  background: #f9f9f9;
}

.condition-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.add-condition-btn {
  width: 100%;
  margin-top: 8px;
}

:deep(.el-divider) {
  margin: 16px 0;
}

:deep(.el-card) {
  border: none !important;
  box-shadow: none !important;
}
</style>
