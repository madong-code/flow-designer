import type { App, Plugin } from 'vue'
import FlowDesignerAntd from './flow-designer/'
import FlowDesignerEp from './flow-designer-ep/'
import FlowDesignerPro from './flow-designer-pro/'

// Element Plus 专用版本
const FlowDesignerEpComponent: any = FlowDesignerEp
FlowDesignerEpComponent.install = function (app: App, options: any) {
  app.component('FlowDesignerEp', FlowDesignerEpComponent)
}

// 通用版本（Antd）
const FlowDesignerAntdComponent: any = FlowDesignerAntd
FlowDesignerAntdComponent.install = function (app: App, options: any) {
  app.component('FlowDesignerAntd', FlowDesignerAntdComponent)
  if (options?.uiLibrary) {
    app.config.globalProperties.$uiLibrary = options.uiLibrary
  }
}

// Pro 版本
const FlowDesignerProComponent: any = FlowDesignerPro
FlowDesignerProComponent.install = function (app: App, options: any) {
  app.component('FlowDesignerPro', FlowDesignerProComponent)
}

export const FlowDesigner = FlowDesignerAntdComponent as typeof FlowDesignerAntdComponent & Plugin
export const FlowDesignerAntd = FlowDesignerAntdComponent as typeof FlowDesignerAntdComponent & Plugin
export const FlowDesignerEp = FlowDesignerEpComponent as typeof FlowDesignerEpComponent & Plugin
export const FlowDesignerPro = FlowDesignerProComponent as typeof FlowDesignerProComponent & Plugin
export default FlowDesigner