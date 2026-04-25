import { PropType } from 'vue';
import type { FDHighLightType, FDNodeConfig } from './index';

export const IngeniousFlowDesignerProps = {
  value: {
    type: Object as PropType<any>,
    default: () => ({})
  },
  highLight: {
    type: Object as PropType<FDHighLightType>,
    default: () => ({
      history_node_names: [],
      history_edge_names: [],
      active_node_names: []
    })
  },
  nodeConfig: {
    type: Array as PropType<FDNodeConfig[]>,
    default: () => []
  },
  viewer: {
    type: Boolean as PropType<boolean>,
    default: false
  },
  panelWidth: {
    type: Number as PropType<number>,
    default: 260
  },
  customPanel: {
    type: Object as PropType<any>,
    default: null
  },
  theme: {
    type: String as PropType<'default' | 'dark'>,
    default: 'default'
  }
};
