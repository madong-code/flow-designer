import { FDFormType } from "../types";

/**
 * 开始节点表单元数据
 * 
 */
export const start:FDFormType = {
  labelWidth: '100px',
  formItems: [{
    name: "name",
    label: "唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入唯一编码'
    }
  },{
    name: "pre_interceptors",
    label: "前置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入前置拦截器'
    }
  }, {
    name: "post_interceptors",
    label: "后置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入后置拦截器'
    }
  }]
}

/**
 * 结束节点表单元数据
 * 
 */
export const end:FDFormType = {
  labelWidth: '100px',
  formItems: [{
    name: "name",
    label: "唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入唯一编码'
    }
  }, {
    name: "pre_interceptors",
    label: "前置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入前置拦截器'
    }
  }, {
    name: "post_interceptors",
    label: "后置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入后置拦截器'
    }
  }]
}

/**
 * 用户任务表单元数据
 * 
 */

export const task:FDFormType = {
  labelWidth: '100px',
  formItems: [{
    name: "name",
    label: "唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入唯一编码'
    }
  }, {
    name: "display_name",
    label: "显示名称",
    component: 'Input',
    componentProps: {
      placeholder: '请输入显示名称'
    }
  }, {
    name: "pre_interceptors",
    label: "前置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入前置拦截器'
    }
  }, {
    name: "post_interceptors",
    label: "后置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入后置拦截器'
    }
  }, {
    name: "form",
    label: "表单",
    component: 'Input',
    componentProps: {
      placeholder: '请输入表单'
    }
  }, 
  {
    name: "assignee",
    label: "参与人",
    component: 'Input',
    componentProps: {
      placeholder: '请输入参与人'
    }
  }, {
    name: "assignment_handler",
    label: "参与人处理类",
    component: 'Input',
    componentProps: {
      placeholder: '请输入参与人处理类'
    }
  }, {
    name: "task_type",
    label: "任务类型",
    component: 'Select',
    componentProps: {
      placeholder: '请选择任务类型',
      options: [
        {
          label: '主办',
          value: 'Major'
        },
        {
          label: '协办',
          value: 'Aidant'
        }
      ]
    }
  }, {
    name: "perform_type",
    label: "参与类型",
    component: 'Select',
    componentProps: {
      placeholder: '请选择参与类型',
      options: [
        {
          label: '普通参与',
          value: 'ANY'
        },
        {
          label: '会签参与',
          value: 'ALL'
        }
      ]
    }
  }, {
    name: "reminder_time",
    label: "提醒时间",
    component: 'Input',
    componentProps: {
      placeholder: '请输入提醒时间'
    }
  }, {
    name: "reminder_repeat",
    label: "重复提醒间隔",
    component: 'Input',
    componentProps: {
      placeholder: '请输入重复提醒间隔'
    }
  }, {
    name: "expire_time",
    label: "期待完成时间",
    component: 'Input',
    componentProps: {
      placeholder: '请输入期待完成时间'
    }
  }, {
    name: "auto_execute",
    label: "是否自动完成",
    component: 'Select',
    componentProps: {
      placeholder: '请选择是否自动完成',
      options: [
        {
          label: '是',
          value: 'Y'
        },
        {
          label: '否',
          value: 'N'
        }
      ]
    }
  }, {
    name: "callback",
    label: "回调处理",
    component: 'Input',
    componentProps: {
      placeholder: '请输入回调处理'
    }
  }]
}
/**
 * 
"expireTime":
"1",
"instanceUrl":
"leaveForm",
"instanceNoClass":
"2",
"preInterceptors":
"3",
"postInterceptors":
"4",
 */
export const process: FDFormType = {
  labelWidth: '130px',
  formItems: [{
    name: "name",
    label: "流程定义唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入流程定义唯一编码'
    }
  }, {
    name: "display_name",
    label: "流程定义显示名称",
    component: 'Input',
    componentProps: {
      placeholder: '请输入流程定义显示名称'
    }
  },{
    name: "expire_time",
    label: "期望完成时间",
    component: 'Input',
    componentProps: {
      placeholder: '请输入期望完成时间'
    }
  },{
    name: "instance_url",
    label: "实例启动Ur",
    component: 'Input',
    componentProps: {
      placeholder: '请输入实例启动Ur'
    }
  },{
    name: "instance_no_class",
    label: "实例编号生成类",
    component: 'Input',
    componentProps: {
      placeholder: '请输入实例编号生成类'
    }
  },{
    name: "pre_interceptors",
    label: "前置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入前置拦截器'
    }
  }, {
    name: "post_interceptors",
    label: "后置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入后置拦截器'
    }
  }]
}
export const subProcess: FDFormType = {
  labelWidth: '130px',
  formItems: [{
    name: "name",
    label: "流程定义唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入流程定义唯一编码'
    }
  }, {
    name: "display_name",
    label: "流程定义显示名称",
    component: 'Input',
    componentProps: {
      placeholder: '请输入流程定义显示名称'
    }
  },{
    name: "form",
    label: "表单",
    component: 'Input',
    componentProps: {
      placeholder: '请输入表单'
    }
  },{
    name: "version",
    label: "版本号",
    component: 'Input',
    componentProps: {
      placeholder: '请输入版本号'
    }
  },]
}
export const decision: FDFormType = {
  labelWidth: '100px',
  formItems: [{
    name: "name",
    label: "唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入唯一编码'
    }
  }, {
    name: "expr",
    label: "决策表达式",
    component: 'Input',
    componentProps: {
      placeholder: '请输入决策表达式'
    }
  },{
    name: "handle_class",
    label: "处理类",
    component: 'Input',
    componentProps: {
      placeholder: '请输入处理类'
    }
  },  {
    name: "clazz",
    label: "类路径",
    component: 'Input',
    componentProps: {
      placeholder: '请输入类路径'
    }
  },{
    name: "method_name",
    label: "方法名",
    component: 'Input',
    componentProps: {
      placeholder: '请输入方法名'
    }
  },{
    name: "args",
    label: "参数变量",
    component: 'Input',
    componentProps: {
      placeholder: '请输入参数变量'
    }
  },{
    name: "pre_interceptors",
    label: "前置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入前置拦截器'
    }
  }, {
    name: "post_interceptors",
    label: "后置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入后置拦截器'
    }
  }]
}
export const fork: FDFormType = {
  labelWidth: '100px',
  formItems: [{
    name: "name",
    label: "唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入唯一编码'
    }
  }]
}
export const join: FDFormType = {
  labelWidth: '100px',
  formItems: [{
    name: "name",
    label: "唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入唯一编码'
    }
  }]
}
export const custom: FDFormType = {
  labelWidth: '100px',
  formItems: [{
    name: "name",
    label: "唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入唯一编码'
    }
  }, {
    name: "display_name",
    label: "显示名称",
    component: 'Input',
    componentProps: {
      placeholder: '请输入显示名称'
    }
  }, {
    name: "clazz",
    label: "类路径",
    component: 'Input',
    componentProps: {
      placeholder: '请输入类路径'
    }
  },{
    name: "method_name",
    label: "方法名",
    component: 'Input',
    componentProps: {
      placeholder: '请输入方法名'
    }
  },{
    name: "args",
    label: "参数变量",
    component: 'Input',
    componentProps: {
      placeholder: '请输入参数变量'
    }
  },{
    name: "pre_interceptors",
    label: "前置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入前置拦截器'
    }
  }, {
    name: "post_interceptors",
    label: "后置拦截器",
    component: 'Input',
    componentProps: {
      placeholder: '请输入后置拦截器'
    }
  }]
}

export const edge: FDFormType = {
  labelWidth: '100px',
  formItems: [{
    name: "name",
    label: "唯一编码",
    component: 'Input',
    componentProps: {
      placeholder: '请输入唯一编码'
    }
  }, {
    name: "display_name",
    label: "显示名称",
    component: 'Input',
    componentProps: {
      placeholder: '请输入显示名称'
    }
    },
    {
      name: "expr",
      label: "表达式",
      component: 'Input',
      componentProps: {
        placeholder: '请输入表达式'
      }
    },
  ]
}