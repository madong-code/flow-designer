import type { App, Plugin } from 'vue'
import FlowDesignerAntd from './flow-designer/'
import FlowDesignerEp from './flow-designer-ep/'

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

export const FlowDesigner = FlowDesignerAntdComponent as typeof FlowDesignerAntdComponent & Plugin
export const FlowDesignerAntd = FlowDesignerAntdComponent as typeof FlowDesignerAntdComponent & Plugin
export const FlowDesignerEp = FlowDesignerEpComponent as typeof FlowDesignerEpComponent & Plugin
export default FlowDesigner