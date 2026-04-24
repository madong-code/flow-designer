import { PropType } from "vue"
import { FDConfigData, FDThemeConfig, FDHighLightType, FDPatternItem, FDControlItem, FDFormType } from "."

/**
 * 组件属性
 */
export const IngeniousFlowDesignerProps = {
  value: {
    type: Object as PropType<FDConfigData>,
    default() {
      return {}
    }
  },
  theme: {
    type: Object as PropType<FDThemeConfig>,
    default() {
      return {}
    }
  },
  highLight: {
    type: Object as PropType<FDHighLightType>,
    default() {
      return {}
    }
  },
  initDndPanel: {
    type: Boolean,
    default: true
  },
  dndPanel: {
    type: Array as PropType<Array<FDPatternItem>>,
  },
  initControl: {
    type: Boolean,
    default: true
  },
  control: {
    type: Array as PropType<Array<FDControlItem>>,
  },
  nodeClick: {
    type: Function,
  },
  edgeClick: {
    type: Function,
  },
  drawerWidth: {
    type: [String, Number] as PropType<string | number>,
    default: '600px'
  },
  modalWidth: {
    type: [String, Number] as PropType<string | number>,
    default: '60%'
  },
  processForm: {
    type: Object as PropType<FDFormType>
  },
  edgeForm: {
    type: Object as PropType<FDFormType>
  },
  defaultEdgeType: {
    type: String,
    default: 'ingenious:transition'
  },
  typePrefix: {
    type: String,
    default: 'ingenious:'
  },
  viewer: {
    type: Boolean,
    default: false
  }
}