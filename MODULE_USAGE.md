# Flow Designer Pro 模块使用文档

## 1. 项目结构

Flow Designer Pro 是一个基于 Vue 3 + TypeScript 开发的工作流设计器组件，提供了丰富的节点类型和自定义能力。项目结构如下：

```
flow-designer-1/
├── examples/              # 示例代码
│   ├── components/        # 示例组件
│   │   ├── common/        # 公共组件
│   │   │   └── CustomDrawer.vue  # 自定义抽屉组件
│   │   ├── custom-panels/ # 自定义属性面板
│   │   │   ├── task-panel.vue        # 任务节点属性面板
│   │   │   ├── sub-process-panel.vue # 子流程节点属性面板
│   │   │   └── decision-panel.vue    # 决策节点属性面板
│   │   └── HomePro.vue    # 主示例组件
│   └── App.vue            # 应用入口
├── packages/              # 核心包
│   ├── flow-designer/     # 设计器
│   │   ├── src/           # 源代码
│   │   │   ├── nodes/     # 节点定义
│   │   │   ├── edges/     # 边定义
│   │   │   ├── plugins/   # 插件
│   │   │   ├── types/     # 类型定义
│   │   │   └── ui/        # UI 组件
│   │   └── index.ts       # 导出文件
│   └── flow-designer/     # 基础版本
└── README.md              # 项目说明
```

## 2. 安装与使用

### 2.1 安装

```bash
# 使用 npm
npm install ingenious-flow-designer --registry=https://registry.npmmirror.com

# 使用 yarn
yarn add ingenious-flow-designer --registry=https://registry.npmmirror.com
```

### 2.2 全局注册

```javascript
import { createApp } from 'vue'
import FlowDesigner from 'ingenious-flow-designer'
import 'ingenious-flow-designer/lib/style.css'

const app = createApp(App)

app.use(FlowDesigner, {
  // 指定UI库：antd | element-plus
  uiLibrary: 'element-plus'
})

app.mount('#app')
```

### 2.3 局部注册

```javascript
import { defineComponent } from 'vue'
import { IngeniousFlowDesigner } from 'ingenious-flow-designer'
import 'ingenious-flow-designer/lib/style.css'

export default defineComponent({
  components: {
    IngeniousFlowDesigner
  }
})
```

## 3. 核心功能

### 3.1 基础用法

```vue
<template>
  <IngeniousFlowDesigner 
    v-model:value="flowData" 
    @on-init="onInit"
    @on-save="onSave"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'

const flowData = ref({
  nodes: [
    {
      id: 'start',
      type: 'start',
      x: 100,
      y: 100,
      label: '开始'
    },
    {
      id: 'task1',
      type: 'task',
      x: 300,
      y: 100,
      label: '任务1',
      properties: {
        assignee: '张三',
        due_date: '2026-05-01',
        priority: 'high'
      }
    },
    {
      id: 'end',
      type: 'end',
      x: 500,
      y: 100,
      label: '结束'
    }
  ],
  edges: [
    {
      id: 'start-task1',
      sourceNodeId: 'start',
      targetNodeId: 'task1',
      type: 'transition'
    },
    {
      id: 'task1-end',
      sourceNodeId: 'task1',
      targetNodeId: 'end',
      type: 'transition'
    }
  ]
})

const onInit = (lf: any) => {
  console.log('Flow Designer 初始化完成', lf)
}

const onSave = (data: any) => {
  console.log('保存流程数据', data)
}
</script>
```

### 3.2 自定义属性面板

Flow Designer Pro 支持自定义属性面板，用于编辑节点的属性。以下是创建自定义属性面板的步骤：

#### 3.2.1 创建自定义面板组件

```vue
<!-- task-panel.vue -->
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
          </el-select>
        </el-form-item>
        <!-- 其他表单字段 -->
      </el-form>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

interface Props {
  data: any
  lf: any
}

const props = defineProps<Props>()
const emit = defineEmits(['update', 'save', 'cancel'])

const form = ref({
  label: '',
  assignee: '',
  due_date: '',
  priority: 'medium',
  // 其他属性
})

watch(() => props.data, (newData) => {
  if (newData) {
    form.value = {
      label: newData.label || '',
      assignee: newData.properties?.assignee || '',
      due_date: newData.properties?.due_date || '',
      priority: newData.properties?.priority || 'medium',
      // 其他属性
    }
  }
}, { immediate: true, deep: true })

const handleAutoSave = () => {
  const updatedData = {
    ...props.data,
    label: form.value.label,
    properties: {
      ...props.data.properties,
      assignee: form.value.assignee,
      due_date: form.value.due_date,
      priority: form.value.priority,
      // 其他属性
    }
  }
  
  emit('update', updatedData)
}
</script>
```

#### 3.2.2 配置自定义面板

```vue
<template>
  <div class="home-pro">
    <IngeniousFlowDesigner
      v-model:value="flowData"
      :dnd-panel="dndPanel"
      @on-init="onInit"
      @on-save="onSave"
    />
    
    <!-- 自定义抽屉组件 -->
    <CustomDrawer
      v-model="drawerVisible"
      :title="drawerTitle"
      :panel="currentPanel"
      :data="currentNodeData"
      :lf="lfInstance"
      @update="handleDrawerUpdate"
      @save="handleDrawerSave"
      @cancel="handleDrawerCancel"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import CustomDrawer from './common/CustomDrawer.vue'
import TaskPanel from './custom-panels/task-panel.vue'
import SubProcessPanel from './custom-panels/sub-process-panel.vue'
import DecisionPanel from './custom-panels/decision-panel.vue'

// 流程数据
const flowData = ref({
  nodes: [
    // 节点数据
  ],
  edges: [
    // 边数据
  ]
})

// 拖拽面板配置
const dndPanel = reactive([
  {
    type: 'task',
    nodeClick: (e: any) => openDrawer('task', e.data)
  },
  {
    type: 'subProcess',
    nodeClick: (e: any) => openDrawer('subProcess', e.data)
  },
  {
    type: 'decision',
    nodeClick: (e: any) => openDrawer('decision', e.data)
  }
])

// 抽屉配置
const drawerConfigMap = {
  task: {
    title: '任务节点属性',
    panel: TaskPanel
  },
  subProcess: {
    title: '子流程节点属性',
    panel: SubProcessPanel
  },
  decision: {
    title: '决策节点属性',
    panel: DecisionPanel
  }
}

// 抽屉状态
const drawerVisible = ref(false)
const drawerTitle = ref('')
const currentPanel = ref(null)
const currentNodeData = ref({})
const lfInstance = ref(null)

// 打开抽屉
const openDrawer = (type: string, data: any) => {
  const config = drawerConfigMap[type]
  if (config) {
    drawerTitle.value = config.title
    currentPanel.value = config.panel
    // 转换LogicFlow节点数据为我们的格式
    const transformedData = {
      ...data,
      label: data.text?.value || data.text || data.label || '',
      properties: data.properties || {}
    }
    currentNodeData.value = transformedData
    drawerVisible.value = true
  }
}

// 初始化事件
const onInit = (lf: any) => {
  lfInstance.value = lf
}

// 保存事件
const onSave = (data: any) => {
  console.log('保存流程数据', data)
}

// 抽屉更新事件
const handleDrawerUpdate = (data: any) => {
  currentNodeData.value = data
}

// 抽屉保存事件
const handleDrawerSave = () => {
  console.log('节点属性已保存', currentNodeData.value)
  drawerVisible.value = false
}

// 抽屉取消事件
const handleDrawerCancel = () => {
  drawerVisible.value = false
}
</script>
```

## 4. 核心 API

### 4.1 组件属性

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| v-model:value | object | - | 流程图数据 |
| theme | FDThemeConfig | - | 主题配置 |
| highLight | FDHighLightType | - | 高亮配置 |
| initDndPanel | boolean | true | 是否初始化拖拽面板 |
| dndPanel | FDPatternItem[] | - | 拖拽面板配置 |
| initControl | boolean | true | 是否初始化控制面板 |
| control | FDControlItem[] | - | 控制面板配置 |
| nodeClick | Function | - | 节点点击事件 |
| edgeClick | Function | - | 边点击事件 |
| drawerWidth | string  number | 600px | 抽屉宽度 |
| modalWidth | string  number | 60% | 弹窗宽度 |
| processForm | FDFormType | - | 流程表单配置 |
| edgeForm | FDFormType | - | 边表单配置 |
| defaultEdgeType | string | transition | 默认边类型 |
| typePrefix | string | - | 自定义节点/边类型前缀 |
| viewer | boolean | false | 是否为查看模式 |

### 4.2 事件

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| on-init | 初始化完成事件 | (lf: any) => void |
| on-render | 渲染完成事件 | (lf: any) => void |
| on-save | 保存事件 | (graphData: any) => void |

### 4.3 数据格式

#### 4.3.1 流程图数据

```typescript
interface FlowData {
  nodes: Node[];
  edges: Edge[];
  // 其他流程属性
  name?: string;
  display_name?: string;
  key?: string;
  version?: string;
  // 其他自定义属性
}
```

#### 4.3.2 节点数据

```typescript
interface Node {
  id: string;
  type: string;
  x: number;
  y: number;
  label: string;
  properties?: Record<string, any>;
  // 其他自定义属性
}
```

#### 4.3.3 边数据

```typescript
interface Edge {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  type: string;
  text?: string;
  properties?: Record<string, any>;
  // 其他自定义属性
}
```

## 5. 自定义配置

### 5.1 拖拽面板配置

```typescript
const dndPanel = [
  {
    type: 'start',
    text: '开始',
    icon: StartSvg,
    sort: 10
  },
  {
    type: 'task',
    text: '用户任务',
    icon: TaskSvg,
    sort: 20,
    nodeClick: (e: any) => {
      // 自定义节点点击事件
      console.log('点击了任务节点', e.data)
    }
  },
  // 其他节点配置
]
```

### 5.2 控制面板配置

```typescript
const control = [
  {
    key: 'zoom-out',
    text: '缩小',
    onClick: () => {
      lf.zoom(false)
    }
  },
  {
    key: 'zoom-in',
    text: '放大',
    onClick: () => {
      lf.zoom(true)
    }
  },
  // 其他控制项配置
]
```

### 5.3 主题配置

```typescript
const theme = {
  primaryColor: '#409eff',
  edgePrimaryColor: '#909399',
  activeColor: '#67c23a',
  historyColor: '#909399',
  backgroundColor: '#f5f7fa'
}
```

## 6. 常见问题与解决方案

### 6.1 节点名称不显示

**问题**：点击节点后，自定义面板中节点名称不显示。

**解决方案**：确保在 `openDrawer` 函数中正确转换节点数据格式：

```javascript
const transformedData = {
  ...data,
  label: data.text?.value || data.text || data.label || '',
  properties: data.properties || {}
}
```

### 6.2 数据不回显

**问题**：修改节点属性后，数据不回显到流程图中。

**解决方案**：确保在自定义面板的 `handleAutoSave` 函数中正确更新数据，并在 CustomDrawer 组件中监听数据变化。

### 6.3 自定义面板不显示

**问题**：点击节点后，自定义面板不显示。

**解决方案**：检查 `dndPanel` 配置中的 `nodeClick` 事件是否正确绑定，确保 `openDrawer` 函数能够被正确调用。

## 7. 示例项目

### 7.1 基本示例

```vue
<template>
  <div class="flow-designer-example">
    <h2>Flow Designer Pro 示例</h2>
    <IngeniousFlowDesigner
      v-model:value="flowData"
      :dnd-panel="dndPanel"
      @on-init="onInit"
      @on-save="onSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const flowData = ref({
  nodes: [
    {
      id: 'start',
      type: 'start',
      x: 100,
      y: 100,
      label: '开始'
    },
    {
      id: 'task1',
      type: 'task',
      x: 300,
      y: 100,
      label: '任务1',
      properties: {
        assignee: '张三',
        due_date: '2026-05-01',
        priority: 'high'
      }
    },
    {
      id: 'end',
      type: 'end',
      x: 500,
      y: 100,
      label: '结束'
    }
  ],
  edges: [
    {
      id: 'start-task1',
      sourceNodeId: 'start',
      targetNodeId: 'task1',
      type: 'transition'
    },
    {
      id: 'task1-end',
      sourceNodeId: 'task1',
      targetNodeId: 'end',
      type: 'transition'
    }
  ]
})

const dndPanel = reactive([
  {
    type: 'start',
    text: '开始'
  },
  {
    type: 'task',
    text: '任务'
  },
  {
    type: 'decision',
    text: '判断'
  },
  {
    type: 'subProcess',
    text: '子流程'
  },
  {
    type: 'end',
    text: '结束'
  }
])

const onInit = (lf: any) => {
  console.log('Flow Designer 初始化完成', lf)
}

const onSave = (data: any) => {
  console.log('保存流程数据', data)
}
</script>
```

### 7.2 高级示例

```vue
<template>
  <div class="flow-designer-advanced">
    <h2>Flow Designer Pro 高级示例</h2>
    <IngeniousFlowDesigner
      v-model:value="flowData"
      :dnd-panel="dndPanel"
      :theme="theme"
      @on-init="onInit"
      @on-save="onSave"
    />
    
    <CustomDrawer
      v-model="drawerVisible"
      :title="drawerTitle"
      :panel="currentPanel"
      :data="currentNodeData"
      :lf="lfInstance"
      @update="handleDrawerUpdate"
      @save="handleDrawerSave"
      @cancel="handleDrawerCancel"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import CustomDrawer from './common/CustomDrawer.vue'
import TaskPanel from './custom-panels/task-panel.vue'

const flowData = ref({
  nodes: [
    {
      id: 'start',
      type: 'start',
      x: 100,
      y: 100,
      label: '开始'
    },
    {
      id: 'task1',
      type: 'task',
      x: 300,
      y: 100,
      label: '任务1',
      properties: {
        assignee: '张三',
        due_date: '2026-05-01',
        priority: 'high'
      }
    },
    {
      id: 'end',
      type: 'end',
      x: 500,
      y: 100,
      label: '结束'
    }
  ],
  edges: [
    {
      id: 'start-task1',
      sourceNodeId: 'start',
      targetNodeId: 'task1',
      type: 'transition'
    },
    {
      id: 'task1-end',
      sourceNodeId: 'task1',
      targetNodeId: 'end',
      type: 'transition'
    }
  ]
})

const theme = {
  primaryColor: '#409eff',
  edgePrimaryColor: '#909399',
  activeColor: '#67c23a',
  historyColor: '#909399',
  backgroundColor: '#f5f7fa'
}

const dndPanel = reactive([
  {
    type: 'task',
    text: '任务',
    nodeClick: (e: any) => openDrawer('task', e.data)
  }
])

const drawerConfigMap = {
  task: {
    title: '任务节点属性',
    panel: TaskPanel
  }
}

const drawerVisible = ref(false)
const drawerTitle = ref('')
const currentPanel = ref(null)
const currentNodeData = ref({})
const lfInstance = ref(null)

const openDrawer = (type: string, data: any) => {
  const config = drawerConfigMap[type]
  if (config) {
    drawerTitle.value = config.title
    currentPanel.value = config.panel
    const transformedData = {
      ...data,
      label: data.text?.value || data.text || data.label || '',
      properties: data.properties || {}
    }
    currentNodeData.value = transformedData
    drawerVisible.value = true
  }
}

const onInit = (lf: any) => {
  lfInstance.value = lf
}

const onSave = (data: any) => {
  console.log('保存流程数据', data)
}

const handleDrawerUpdate = (data: any) => {
  currentNodeData.value = data
}

const handleDrawerSave = () => {
  drawerVisible.value = false
}

const handleDrawerCancel = () => {
  drawerVisible.value = false
}
</script>
```

## 8. 总结

Flow Designer Pro 是一个功能强大、易于使用的工作流设计器组件，它提供了以下核心功能：

1. **丰富的节点类型**：支持开始、任务、决策、子流程、结束等多种节点类型。
2. **自定义属性面板**：允许用户创建自定义的属性编辑面板，满足不同业务场景的需求。
3. **灵活的配置选项**：支持拖拽面板、控制面板、主题等多种配置选项。
4. **完整的事件系统**：提供初始化、渲染、保存等多种事件，方便用户进行扩展。
5. **良好的兼容性**：支持 Element Plus UI 库，与现代前端框架无缝集成。

通过本文档的介绍，您应该能够快速上手 Flow Designer Pro，并根据自己的业务需求进行定制和扩展。如果您在使用过程中遇到任何问题，请参考常见问题与解决方案部分，或查看项目源码获取更多信息。