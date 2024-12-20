import type { App, Plugin } from 'vue'
import FlowDesigner from './flow-designer/'
const IngeniousDesigner: any = FlowDesigner
IngeniousDesigner.install = function (app: App, options: any) {
  app.component('IngeniousDesigner', IngeniousDesigner)
  if(options?.uiLibrary) {
    app.config.globalProperties.$uiLibrary= options.uiLibrary
  }
}
export default IngeniousDesigner as typeof IngeniousDesigner &Plugin
