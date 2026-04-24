---
name: flow-designer 重构为独立 ele-plus 版本
overview: 将 flow-designer 重构为 flow-designer-ep（Element Plus 专用版本），保留原版作为 Antd 参考，并在 examples 中演示两个版本
todos:
  - id: create-ep-package
    content: 创建 packages/flow-designer-ep 目录结构和核心文件
    status: completed
  - id: create-ep-ui-components
    content: 实现 Element Plus UI 组件（Drawer/Modal/Form）
    status: completed
    dependencies:
      - create-ep-package
  - id: refactor-ep-entry
    content: 重构 index.vue 使用 Element Plus 组件
    status: completed
    dependencies:
      - create-ep-ui-components
  - id: rename-to-antd
    content: 将原 packages/flow-designer 重命名为 packages/flow-designer-antd
    status: completed
  - id: create-examples
    content: 创建 examples 双版本演示入口和组件
    status: completed
    dependencies:
      - create-ep-entry
      - rename-to-antd
  - id: update-package-config
    content: 更新 package.json 和 vite 配置
    status: completed
    dependencies:
      - create-examples
---

## 产品概述

将 flow-designer 重构为两个独立版本：Element Plus 专用版本（主要维护）和 Antd 参考版本

## 核心功能

1. **flow-designer-ep（主版本）**：基于 Element Plus 的流程设计器组件

- 直接集成 Element Plus 组件，移除 UIAdapter 动态适配层
- 优化代码结构，提升运行时性能
- 组件包括：抽屉、表单、弹窗、按钮等

2. **flow-designer-antd（参考版本）**：基于 Ant Design Vue 的流程设计器组件

- 保留原有 UIAdapter 架构作为参考
- 功能与 EP 版本保持一致
- 可作为迁移指南或特殊需求使用

3. **examples 双版本演示**：在 examples 中同时演示两个版本

- Antd 版本演示页
- Element Plus 版本演示页
- 提供版本切换入口

## 技术栈

- 前端框架：Vue 3 + TypeScript
- 流程引擎：LogicFlow
- 主 UI 库：Element Plus（主要版本）
- 参考 UI 库：Ant Design Vue（参考版本）
- 构建工具：Vite

## 目录结构

```
packages/
├── flow-designer-ep/           # [NEW] Element Plus 专用版本
│   ├── src/
│   │   ├── index.vue           # 主入口
│   │   ├── ui/                 # Element Plus UI 组件
│   │   │   ├── EpDrawer.vue    # [NEW] Element Plus 抽屉
│   │   │   ├── EpModal.vue     # [NEW] Element Plus 弹窗
│   │   │   └── EpForm.vue      # [NEW] Element Plus 表单
│   │   ├── plugins/flow.ts    # Flow 插件
│   │   ├── nodes/              # 节点定义
│   │   ├── edges/              # 边定义
│   │   └── types/              # 类型定义
│   └── index.ts                # 导出入口
├── flow-designer-antd/         # [NEW] Antd 参考版本
│   ├── src/                    # 从原 flow-designer 复制并保留 UIAdapter
│   └── index.ts
└── flow-designer/              # [DELETE] 移除原目录

examples/
├── main-ep.ts                  # [NEW] Element Plus 版本入口
├── main-antd.ts                # [NEW] Antd 版本入口
├── App.vue                     # [MODIFY] 改为版本选择页面
└── components/
    ├── HomeAntd.vue            # [NEW] Antd 版本演示
    └── HomeEp.vue              # [NEW] Element Plus 版本演示
```

## 实施步骤

1. 创建 packages/flow-designer-ep，直接使用 Element Plus 组件
2. 将原 packages/flow-designer 重命名为 packages/flow-designer-antd
3. 配置 examples 支持双版本演示
4. 更新 package.json 依赖package.json 依赖