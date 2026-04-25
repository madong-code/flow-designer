import type { LGraphData } from '@logicflow/core';

export interface FDHighLightType {
  history_node_names: string[];
  history_edge_names: string[];
  active_node_names: string[];
}

export interface FDNodeConfig {
  type: string;
  label: string;
  icon?: string;
  color?: string;
  properties?: any;
  customPanel?: any;
}

export interface FlowDesignerProps {
  value: LGraphData;
  highLight?: FDHighLightType;
  nodeConfig?: FDNodeConfig[];
  viewer?: boolean;
  panelWidth?: number;
  customPanel?: any;
  theme?: 'default' | 'dark';
}
