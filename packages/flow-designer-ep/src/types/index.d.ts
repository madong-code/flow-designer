import { GraphConfigData } from "@logicflow/core";
import { VNode } from "vue";

export declare type FDConfigData = {
  name?: string;
  display_name?: string;
  type?: string;
  instance_url?: string;
  expire_time?: string;
  instance_no_class?: string;
} & GraphConfigData

export declare type FDThemeConfig = {
  primaryColor?: string;
  edgePrimaryColor?: string;
  activeColor?: string;
  historyColor?: string;
  backgroundColor?: string;
}

export declare type FDHighLightType = {
  history_node_names?: Array<string>;
  history_edge_names?: Array<string>;
  active_node_names?: Array<string>;
}

export declare type FDPatternItem = {
  type?: string;
  text?: string;
  label?: string;
  icon?: string;
  className?: string;
  properties?: object;
  callback?: () => void;
  hide?: boolean;
  sort?: number;
  drawerTitle?: string;
  nodeClick?: (e: any) => void;
  form?: FDFormType;
};

export declare type FDFormType = {
  labelWidth?: string;
  formItems: Array<FDFormItemType>;
}

export declare type FDFormItemType = {
  name: string;
  label?: string;
  component?: 'Input' | 'Select';
  render?: (args: any) => VNode;
  componentProps?: any;
  slot?: string;
  helpMessage?: string | Array<string>;
  formItemProps?: any;
}

export declare type FDControlItem = {
  key?: string;
  iconClass?: string;
  title?: string;
  text?: string;
  onClick?: Function
  hide?: boolean;
  sort?: number;
}