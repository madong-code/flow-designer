<template>
  <div class="editor-properties">
    <el-divider content-position="left">编辑器属性</el-divider>
    <el-form :model="editorProps" label-width="80px" size="small">
      <el-form-item label="宽度">
        <el-input-number
          v-model="editorProps._width"
          :min="40"
          :max="500"
          controls-position="right"
          @change="handleEditorPropsChange"
        />
      </el-form-item>
      <el-form-item label="高度">
        <el-input-number
          v-model="editorProps._height"
          :min="20"
          :max="300"
          controls-position="right"
          @change="handleEditorPropsChange"
        />
      </el-form-item>
      <el-form-item label="圆角">
        <el-input-number
          v-model="editorProps._radius"
          :min="0"
          :max="50"
          controls-position="right"
          @change="handleEditorPropsChange"
        />
      </el-form-item>
      <el-form-item label="边线颜色">
        <el-color-picker
          v-model="editorProps._stroke"
          show-alpha
          @change="handleEditorPropsChange"
        />
      </el-form-item>
      <el-form-item label="边线宽度">
        <el-input-number
          v-model="editorProps._strokeWidth"
          :min="1"
          :max="10"
          controls-position="right"
          @change="handleEditorPropsChange"
        />
      </el-form-item>
      <el-form-item label="背景色">
        <el-color-picker
          v-model="editorProps._fill"
          show-alpha
          @change="handleEditorPropsChange"
        />
      </el-form-item>
      <el-form-item label="透明度">
        <el-slider
          v-model="editorProps._opacity"
          :min="0"
          :max="1"
          :step="0.1"
          :show-tooltip="true"
          @change="handleEditorPropsChange"
        />
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import type { EditorProperties } from './types';

interface Props {
  data: any;
  lf: any;
}

const props = defineProps<Props>();

const emit = defineEmits(['update']);

const editorProps = ref<EditorProperties>({
  _width: 120,
  _height: 40,
  _radius: 4,
  _stroke: '#3068EC',
  _strokeWidth: 1.5,
  _fill: '#3068EC08',
  _opacity: 1
});

watch(() => props.data, (newData) => {
  if (newData && newData.properties) {
    editorProps.value = {
      _width: newData.properties._width ?? 120,
      _height: newData.properties._height ?? 40,
      _radius: newData.properties._radius ?? 4,
      _stroke: newData.properties._stroke ?? '#3068EC',
      _strokeWidth: newData.properties._strokeWidth ?? 1.5,
      _fill: newData.properties._fill ?? '#3068EC08',
      _opacity: newData.properties._opacity ?? 1
    };
  }
}, { immediate: true, deep: true });

const handleEditorPropsChange = () => {
  emit('update', { ...props.data, properties: { ...props.data.properties, ...editorProps.value } });
};

defineExpose({
  editorProps
});
</script>

<style scoped>
.editor-properties {
  margin-top: 16px;
}

:deep(.el-divider) {
  margin: 12px 0;
}
</style>
