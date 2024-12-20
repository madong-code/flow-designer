import type { DefineComponent, ExtractPropTypes } from "vue";

import { IngeniousFlowDesignerProps } from '../flow-designer/src/types/props.ts'
type mProps = Partial<ExtractPropTypes<typeof IngeniousFlowDesignerProps>>

declare module 'ingenious-flow-designer' {
  const _default: DefineComponent<mProps>
  export default _default
}
// 导出所有的类型
export * from '../flow-designer/src/types'