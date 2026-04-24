<template>
  <el-drawer v-model="visible" :title="mTitle" :size="width" direction="rtl" destroy-on-close>
    <el-form :model="formState" :label-width="form.labelWidth || '100px'">
      <el-form-item :prop="item.name" :label="item.label" v-for="item in form.formItems" v-bind="item.formItemProps">
        <template #label v-if="item.helpMessage && item.helpMessage.length">
          {{ item.label }}
          <el-tooltip placement="top">
            <template #content>
              <template v-if="Array.isArray(item.helpMessage)">
                <div v-for="msg in item.helpMessage">{{ msg }}</div>
              </template>
              <template v-else>
                {{ item.helpMessage }}
              </template>
            </template>
            <div style="justify-content: center;align-items: center;display: flex;height:32px;margin-left: 4px;">
              <img :src="QuestionSvg" />
            </div>
          </el-tooltip>
        </template>
        <el-input v-if="item.component == 'Input'" v-model="formState[item.name]" v-bind="{...item.componentProps}"></el-input>
        <el-select v-else-if="item.component == 'Select'" v-model="formState[item.name]" v-bind="{...item.componentProps}">
          <el-option v-for="(itemm,index) in item.componentProps?.options || []" :key="index" :label="itemm.label" :value="itemm.value" />
        </el-select>
        <template v-else-if="item.slot">
          <slot :name="item.slot" v-bind="currentData"></slot>
        </template>
        <component v-else :is="item.render ? item.render(currentData) : undefined" v-model="formState[item.name]" />
      </el-form-item>
    </el-form>
  </el-drawer>
</template>
<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { ElMessage } from 'element-plus';
import QuestionSvg from '../assets/images/question.svg'
import type { FDFormType } from '../types';

const visible = ref(false)
const props = defineProps({
  title: {
    type: String as any
  },
  width: {
    type: [String, Number] as any,
    default: '600px'
  }
})
const mTitle = ref(props.title)
const formState = reactive<any>({})
watch(() => props.title, () => {
  mTitle.value = props.title
})
const form = ref<FDFormType>({} as any)
const currentData = ref()
let watchMap: any = {}
defineExpose({
  show(e: any) {
    currentData.value = e;
    Object.keys(formState).forEach(key => {
      formState[key] = undefined
    })

    form.value = e.patternItem?.form || {}
    const lf = currentData.value.lf
    const typePrefix = lf.graphModel.props.typePrefix || ''
    
    form.value?.formItems?.forEach((item: any) => {
      let stopWatch = watchMap[item.name]
      if (stopWatch) {
        stopWatch()
      }
      stopWatch = watch(() => formState[item.name], (n, o) => {
        if (e.data.type == 'process') {
          lf.graphModel[item.name] = n
          const { eventCenter } = lf.graphModel;
          eventCenter.emit("update:graphModel", lf.graphModel);
        } else if (e.data.type == `${typePrefix}transition`) {
          if (item.name == 'name') {
            lf.changeEdgeId(o, n);
          } else if (item.name == 'display_name') {
            lf.updateText(formState.name, n);
          } else {
            lf.setProperties(formState.name, {
              [item.name]: n,
            });
          }
        } else {
          if (item.name == 'name') {
            lf.changeNodeId(o, n);
          } else if (item.name == 'display_name') {
            lf.updateText(formState.name, n);
          } else {
            lf.setProperties(formState.name, {
              [item.name]: n,
            });
          }
        }
      }, {
        deep: true
      })
      watchMap[item.name] = stopWatch
    })
    
    if (e.data.type == 'process') {
      mTitle.value = '设置流程属性'
      Object.keys(e.data.properties || {}).forEach(key => {
        formState[key] = e.data.properties[key]
      })
    } else if (e.data.type == `${typePrefix}transition`) {
      mTitle.value = '设置边属性'
      formState.name = e.data.id
      formState.displayName = e.data.text?.value
      Object.keys(e.data.properties || {}).forEach(key => {
        formState[key] = e.data.properties[key]
      })
    } else {
      if (e.patternItem?.drawerTitle) {
        mTitle.value = e.patternItem?.drawerTitle
      } else {
        if (e.patternItem?.text) {
          mTitle.value = `设置【${e.patternItem?.text.replace('节点', '')}】节点属性`
        } else {
          mTitle.value = '设置属性'
        }
      }
      formState.name = e.data.id
      formState.display_name = e.data.text?.value
      Object.keys(e.data.properties || {}).forEach(key => {
        formState[key] = e.data.properties[key]
      })
    }
    visible.value = true
  }
})
</script>