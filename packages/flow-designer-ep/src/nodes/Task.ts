// Task.ts - 美化后的任务节点（带用户头像）
import { GraphModel, h, RectNode, RectNodeModel } from "@logicflow/core";
import nodeTaskSvgStr from '../assets/images/node-task.svg?raw'
import { parseSvg } from '../tool'
import { ColorEnum, NodeSizeEnum, NodeStateEnum } from "../types/enums";
const nodeTaskPaths = parseSvg(nodeTaskSvgStr)

class TaskModel extends RectNodeModel {
  constructor(data: any, graphModel: GraphModel) {
      super(data, graphModel)
      if (data.properties) {
          this.width = (data.properties.width ? data.properties.width : NodeSizeEnum.width) as number
          this.height = (data.properties.height ? data.properties.height :NodeSizeEnum.height) as number
      }
  }

  setAttributes(): void {
    if((this.text && this.text.value == "") || !this.text) {
      this.text.value = "用户任务";
    }
  }
  
  getNodeStyle() {
    const theme = this.graphModel.props.theme;
    const style = super.getNodeStyle();
    
    if(this.properties.state == NodeStateEnum.history) {
      style.stroke = theme.historyColor || ColorEnum.historyColor;
      style.fill = `${theme.historyColor || ColorEnum.historyColor}10`;
    } else if(this.properties.state == NodeStateEnum.active) {
      style.stroke = theme.activeColor || ColorEnum.activeColor;
      style.fill = `${theme.activeColor || ColorEnum.activeColor}10`;
    } else {
      style.stroke = theme.primaryColor || ColorEnum.primaryColor;
      style.fill = `${theme.primaryColor || ColorEnum.primaryColor}08`;
    }
    
    style.strokeWidth = 1.5;
    return style;
  }
}

class TaskView extends RectNode {
  private getUserAvatar() {
    const { model } = this.props;
    const { x, y, width, height } = model;
    const style = model.getNodeStyle();
    const avatarSize = 24;
    const padding = 10;
    
    return h(
      "svg",
      {
        x: x - width / 2 + padding,
        y: y - avatarSize / 2,
        width: avatarSize,
        height: avatarSize,
        viewBox: "0 0 24 24"
      },
      [
        // 头像背景圆
        h("circle", {
          cx: 12,
          cy: 12,
          r: 11,
          fill: `${style.stroke}20`,
          stroke: style.stroke,
          strokeWidth: 1
        }),
        ...nodeTaskPaths.map(d => {
          return h("path", {
            fill: "none",
            stroke: style.stroke,
            strokeWidth: 1.5,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d
          })
        })
      ]
    );
  }

  // 左侧装饰条
  private getLeftBar() {
    const { model } = this.props;
    const { x, y, width, height } = model;
    const style = model.getNodeStyle();
    const barWidth = 4;
    
    return h("rect", {
      x: x - width / 2,
      y: y - height / 2,
      width: barWidth,
      height,
      rx: 2,
      ry: 2,
      fill: style.stroke,
      opacity: 0.8
    });
  }

  getResizeShape() {
    const { model } = this.props;
    const { x, y, width, height, radius } = model;
    const style = model.getNodeStyle();
    return h("g", {}, [
      h("rect", {
        ...style,
        x: x - width / 2,
        y: y - height / 2,
        rx: radius,
        ry: radius,
        width,
        height
      }),
      this.getLeftBar(),
      this.getUserAvatar()
    ]);
  }
}

export default {
  type: "task",
  view: TaskView,
  model: TaskModel,
};
