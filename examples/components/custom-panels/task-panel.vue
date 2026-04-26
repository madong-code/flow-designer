<template>
  <div class="custom-task-panel">
    <div class="panel-content">
      <div class="panel-header">
        <span>任务节点属性</span>
      </div>
      <el-form :model="form" label-width="100px" size="small">
        <el-form-item label="节点名称">
          <el-input v-model="form.label" placeholder="请输入任务名称" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="负责人">
          <el-select v-model="form.assignee" placeholder="请选择负责人" clearable @change="handleAutoSave">
            <el-option label="张三" value="zhangsan" />
            <el-option label="李四" value="lisi" />
            <el-option label="王五" value="wangwu" />
            <el-option label="赵六" value="zhaoliu" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="截止日期">
          <el-date-picker
            v-model="form.due_date"
            type="date"
            placeholder="选择截止日期"
            value-format="YYYY-MM-DD"
            @change="handleAutoSave"
          />
        </el-form-item>
        
        <el-form-item label="优先级">
          <el-select v-model="form.priority" placeholder="请选择优先级" @change="handleAutoSave">
            <el-option label="低" value="low" />
            <el-option label="中" value="medium" />
            <el-option label="高" value="high" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="任务类型">
          <el-select v-model="form.task_type" placeholder="请选择任务类型" @change="handleAutoSave">
            <el-option label="用户任务" value="userTask" />
            <el-option label="脚本任务" value="scriptTask" />
            <el-option label="服务任务" value="serviceTask" />
            <el-option label="接收任务" value="receiveTask" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="表单Key">
          <el-input v-model="form.form_key" placeholder="请输入表单Key" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="描述">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入任务描述"
            @change="handleAutoSave"
          />
        </el-form-item>
        
        <el-divider content-position="left">高级配置</el-divider>
        
        <el-form-item label="审批人">
          <el-input v-model="form.approver" placeholder="请输入审批人" @change="handleAutoSave" />
        </el-form-item>
        
        <el-form-item label="通知方式">
          <el-checkbox-group v-model="form.notification_methods" @change="handleAutoSave">
            <el-checkbox label="email">邮件</el-checkbox>
            <el-checkbox label="sms">短信</el-checkbox>
            <el-checkbox label="wechat">微信</el-checkbox>
            <el-checkbox label="system">系统消息</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item label="超时处理">
          <el-select v-model="form.timeout_action" placeholder="请选择超时处理方式" @change="handleAutoSave">
            <el-option label="自动处理" value="autoProcess" />
            <el-option label="升级处理" value="escalate" />
            <el-option label="忽略" value="ignore" />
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
  assignee: '',
  due_date: '',
  priority: 'medium',
  task_type: 'userTask',
  form_key: '',
  description: '',
  approver: '',
  notification_methods: [] as string[],
  timeout_action: 'autoProcess'
});

watch(() => props.data, (newData) => {
  if (newData) {
    form.value = {
      label: newData.label || '',
      assignee: newData.properties?.assignee || '',
      due_date: newData.properties?.due_date || '',
      priority: newData.properties?.priority || 'medium',
      task_type: newData.properties?.task_type || 'userTask',
      form_key: newData.properties?.form_key || '',
      description: newData.properties?.description || '',
      approver: newData.properties?.approver || '',
      notification_methods: newData.properties?.notification_methods || [],
      timeout_action: newData.properties?.timeout_action || 'autoProcess'
    };
  }
}, { immediate: true, deep: true });

const handleAutoSave = () => {
  const updatedData = {
    ...props.data,
    label: form.value.label,
    properties: {
      ...props.data.properties,
      assignee: form.value.assignee,
      due_date: form.value.due_date,
      priority: form.value.priority,
      task_type: form.value.task_type,
      form_key: form.value.form_key,
      description: form.value.description,
      approver: form.value.approver,
      notification_methods: form.value.notification_methods,
      timeout_action: form.value.timeout_action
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
.custom-task-panel {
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
