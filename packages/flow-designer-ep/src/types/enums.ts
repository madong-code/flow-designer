/**
 * 颜色枚举
 */
export enum ColorEnum {
  primaryColor = '#3068EC',
  edgePrimaryColor = '#3068EC',
  activeColor = '#FA7E55',
  historyColor = '#28C7A3',
  backgroundColor = '#FFFFFF'
}

/**
 * 节点状态枚举
 */
export enum NodeStateEnum {
  history = 'history',
  active = 'active',
  normal = 'normal'
}

/**
 * 节点类型枚举
 */
export enum NodeTypeEnum {
  start = 'start',
  end = 'end',
  task = 'task',
  process = 'process',
  subProcess = 'sub_process',
  decision = 'decision',
  fork = 'fork',
  join = 'join',
  custom = 'custom'
}

/**
 * 节点默认大小
 */
export enum NodeSizeEnum {
  width = 120,
  height = 40
}