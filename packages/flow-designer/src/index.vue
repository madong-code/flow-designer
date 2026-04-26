<template>
  <Drawer ref="drawerRef" :title="drawerTitle" :width="props.drawerWidth"></Drawer>
  <Modal ref="modalRef" :title="modalTitle" :width="props.modalWidth"></Modal>
  <div ref="container" style="width: 100%;height:100%"></div>
</template>
<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue';
import LogicFlow from "@logicflow/core";
import "@logicflow/core/lib/style/index.css";
import "@logicflow/extension/lib/style/index.css";
import Flow from './plugins/flow';
import './assets/styles/flow.css'
import type { FDHighLightType } from './types';
import { NodeStateEnum } from './types/enums';
import { IngeniousFlowDesignerProps } from './types/props'
import Drawer from './ui/drawer.vue';
import Modal from './ui/modal.vue';

const drawerRef = ref()
const modalRef = ref()
const drawerTitle = ref('节点属性')
const modalTitle = ref('节点属性')
const props = defineProps(IngeniousFlowDesignerProps)

LogicFlow.use(Flow, {
  ...props,
  drawerRef,
  modalRef,
});

const emits = defineEmits(['update:value', 'on-init', 'on-render', 'on-save'])
const lfInstance = ref();

const setHighLight = (data: FDHighLightType) => {
  if (!data) return;
  const lf = lfInstance.value;
  if (!lf) return;
  if (Array.isArray(data.history_node_names) && data.history_node_names.length) {
    data.history_node_names.forEach(nodeId => {
      lf.getNodeModelById(nodeId)?.setProperties({
        state: NodeStateEnum.history,
      });
    })
  }
  if (Array.isArray(data.history_edge_names) && data.history_edge_names.length) {
    data.history_edge_names.forEach(edgeId => {
      lf.getEdgeModelById(edgeId)?.setProperties({
        state: NodeStateEnum.history,
      });
    })
  }
  if (Array.isArray(data.active_node_names) && data.active_node_names.length) {
    data.active_node_names.forEach(nodeId => {
      lf.getNodeModelById(nodeId)?.setProperties({
        state: NodeStateEnum.active,
      });
    })
  }
}

const myRender = (data: any) => {
  const lf = lfInstance.value;
  if (!lf) return;
  lf.render(data);
  setHighLight(props.highLight)
  emits('on-render', lf)
}

const isHistoryChange = ref(false)

onMounted(() => {
  if (!container.value) return;
  lfInstance.value = new LogicFlow({
    container: container.value,
    grid: true,
    isSilentMode: props.viewer,
    themeMode: props.theme,
    zoomOptions: {
      min: 0.1,
      max: 2
    }
  });
  const lf = lfInstance.value;
  emits('on-init', lf)
  const { eventCenter } = lf.graphModel;
  eventCenter.on('history:change', () => {
    isHistoryChange.value = true
    emits('update:value', lf.getGraphData())
  })
  eventCenter.on('update:graphModel', () => {
    isHistoryChange.value = true
    emits('update:value', lf.getGraphData())
  })
  eventCenter.on('update:graphData', (data: any) => {
    myRender(data)
  })
  eventCenter.on('update:highlight', (data: any) => {
    setHighLight(data)
  })
  eventCenter.on('custom:save', (data: any) => {
    emits('on-save', data)
  })
  myRender(props.value)
})

watch(() => props.value, (newVal) => {
  if (!isHistoryChange.value) {
    myRender(newVal);
  }
  isHistoryChange.value = false
}, {
  deep: true
})

watch(() => props.highLight, (newVal) => {
  setHighLight(newVal)
}, {
  deep: true
})

watch(() => props.theme, (newVal) => {
  if (lfInstance.value) {
    lfInstance.value.setTheme({}, newVal);
  }
})



watch(() => props.width, (newVal) => {
  if (container.value) {
    container.value.style.width = newVal;
  }
})

watch(() => props.height, (newVal) => {
  if (container.value) {
    container.value.style.height = newVal;
  }
})

const container = ref<HTMLElement>()

defineExpose({
  lfInstance,
  drawerRef
});
</script>
