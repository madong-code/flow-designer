export enum ColorEnum {
  primaryColor = '#3068EC',
  edgePrimaryColor = '#3068EC',
  activeColor = '#FA7E55',
  historyColor = '#28C7A3',
  errorColor = '#f56c6c',
  successColor = '#67c23a',
  backgroundColor = '#FFFFFF'
}

export enum NodeStateEnum {
  history = 'history',
  active = 'active',
  error = 'error',
  normal = 'normal'
}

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

export enum NodeSizeEnum {
  width = 120,
  height = 40
}
