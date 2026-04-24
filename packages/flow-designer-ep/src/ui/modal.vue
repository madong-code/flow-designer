<template>
  <el-dialog v-model="visible" :title="mTitle" width="60%" destroy-on-close>
    <div style="height:600px;overflow-y: scroll;">
      <el-input input-style="height:600px;" type="textarea" v-model="graphData" v-if="['import', 'highlight'].includes(type)"></el-input>
      <vue-json-pretty v-else :showLineNumber="true" :data="graphData" />
    </div>
    <template #footer>
      <div v-if="['import', 'highlight'].includes(type)">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="handleSumit">确定</el-button>
      </div>
      <el-button v-else type="primary" @click="handleCopy">复制</el-button>
    </template>
  </el-dialog>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue';
import { ElMessage } from 'element-plus';
import VueJsonPretty from 'vue-json-pretty';
import 'vue-json-pretty/lib/styles.css';

const visible = ref(false)
const props = defineProps({
  title: {
    type: String as any
  }
})
const graphData = ref()
const mTitle = ref(props.title)
const type = ref('see')
const lf = ref()
watch(() => props.title, () => {
  mTitle.value = props.title
})

const handleCopy = () => {
  navigator.clipboard.writeText(JSON.stringify(graphData.value, null, 2)).then(() => {
    ElMessage.success('复制成功')
  }).catch(() => {
    ElMessage.error('复制失败')
  })
}

const handleSumit = () => {
  try {
    const jsonObj = JSON.parse(graphData.value || '{}')
    const { eventCenter } = lf.value.graphModel;
    if (type.value == 'import') {
      eventCenter.emit("update:graphData", jsonObj);
      ElMessage.success('导入成功')
    } else if (type.value == 'highlight') {
      eventCenter.emit("update:highlight", jsonObj);
      ElMessage.success('设置高亮成功')
    }
    visible.value = false
  } catch (err) {
    ElMessage.error('数据格式错误')
  }
}

defineExpose({
  show(e: any) {
    type.value = e.type
    lf.value = e.lf
    if (e.type == 'import') {
      mTitle.value = "导入流程数据"
    } else if (e.type == 'highlight') {
      mTitle.value = "设置高亮数据"
    } else {
      mTitle.value = "查看流程数据"
    }
    graphData.value = e.graphData
    visible.value = true
  },
})
</script>