// Custom.ts - 美化后的自定义节点（使用独立图标）
import { h, type GraphModel, RectNode, RectNodeModel } from "@logicflow/core";
import nodeCustomSvgStr from '../assets/images/node-custom.svg?raw'
import { parseSvg } from '../tool'
import { ColorEnum, NodeSizeEnum, NodeStateEnum } from "../types/enums";
const nodeCustomPaths = parseSvg(nodeCustomSvgStr)

class CustomModel extends RectNodeModel {

  constructor(data: any, graphModel: GraphModel) {
      super(data, graphModel)
      if (data.properties) {
          this.width = (data.properties.width ? data.properties.width : NodeSizeEnum.width) as number
          this.height = (data.properties.height ? data.properties.height :NodeSizeEnum.height) as number
      }
  }

  setAttributes(): void {
    if((this.text && this.text.value == "") || !this.text) {
      this.text.value = "自定义任务";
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
    style.strokeDasharray = "5 3"; // 自定义节点使用虚线边框
    return style;
  }
}

class CustomView extends RectNode {
  private getCustomIcon() {
    const { model } = this.props;
    const { x, y, width, height } = model;
    const style = model.getNodeStyle();
    const iconSize = 22;
    const padding = 10;
    
    return h(
      "svg",
      {
        x: x - width / 2 + padding,
        y: y - iconSize / 2,
        width: iconSize,
        height: iconSize,
        viewBox: "0 0 24 24"
      },
      [
        // 图标背景圆
        h("circle", {
          cx: 12,
          cy: 12,
          r: 10,
          fill: `${style.stroke}15`,
          stroke: "none"
        }),
        ...nodeCustomPaths.map(d => {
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

  // 左上角装饰标记
  private getCornerMarker() {
    const { model } = this.props;
    const { x, y, width, height } = model;
    const style = model.getNodeStyle();
    const markerSize = 8;
    
    return h("path", {
      d: `M ${x - width / 2} ${y - height / 2 + markerSize} L ${x - width / 2} ${y - height / 2} L ${x - width / 2 + markerSize} ${y - height / 2}`,
      fill: "none",
      stroke: style.stroke,
      strokeWidth: 2,
      opacity: 0.6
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
      this.getCornerMarker(),
      this.getCustomIcon()
    ]);
  }
}

export default {
  type: "custom",
  view: CustomView,
  model: CustomModel,
};
