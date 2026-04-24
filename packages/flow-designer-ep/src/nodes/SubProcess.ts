// SubProcess.ts - 美化后的子流程节点
import { GraphModel, h, RectNode, RectNodeModel } from "@logicflow/core";
import subProcessSvgStr from '../assets/images/subProcess.svg?raw'
import { parseSvg } from '../tool'
import { ColorEnum, NodeSizeEnum, NodeStateEnum } from "../types/enums";
const paths = parseSvg(subProcessSvgStr)

class SubProcessModel extends RectNodeModel {
  constructor(data: any, graphModel: GraphModel) {
      super(data, graphModel)
      if (data.properties) {
          this.width = (data.properties.width ? data.properties.width : NodeSizeEnum.width) as number
          this.height = (data.properties.height ? data.properties.height :NodeSizeEnum.height) as number
      }
  }

  setAttributes(): void {
    if((this.text && this.text.value == "") || !this.text) {
      this.text.value = "子流程";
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

class SubProcessView extends RectNode {
  private getIcon() {
    const { model } = this.props;
    const { x, y, width, height } = model;
    const style = model.getNodeStyle();
    const iconSize = 16;
    return h(
      "svg",
      {
        x: x - width / 2 + 10,
        y: y - height / 2 + 6,
        width: iconSize,
        height: iconSize,
        viewBox: "0 0 24 24"
      },
      ...paths.map(d => {
        return h("path", {
          fill: style.stroke,
          d
        })
      }),
    );
  }

  // 子流程特有的双边框装饰
  private getDoubleBorder() {
    const { model } = this.props;
    const { x, y, width, height } = model;
    const style = model.getNodeStyle();
    const borderOffset = 5;
    
    return h("rect", {
      x: x - width / 2 + borderOffset,
      y: y - height / 2 + borderOffset,
      width: width - borderOffset * 2,
      height: height - borderOffset * 2,
      rx: 2,
      ry: 2,
      fill: "none",
      stroke: style.stroke,
      strokeWidth: 1,
      opacity: 0.4,
      strokeDasharray: "3 2"
    });
  }

  // 底部装饰条
  private getBottomBar() {
    const { model } = this.props;
    const { x, y, width, height } = model;
    const style = model.getNodeStyle();
    const barHeight = 3;
    
    return h("rect", {
      x: x - width / 2,
      y: y + height / 2 - barHeight,
      width: width,
      height: barHeight,
      rx: 0,
      ry: 0,
      fill: style.stroke,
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
      this.getDoubleBorder(),
      this.getBottomBar(),
      this.getIcon()
    ]);
  }
}

export default {
  type: "sub_process",
  view: SubProcessView,
  model: SubProcessModel,
};
