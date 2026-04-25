import { GraphModel, h, DiamondNode, DiamondNodeModel } from "@logicflow/core";
import { ColorEnum, NodeStateEnum } from "../types/enums";

class ForkModel extends DiamondNodeModel {
  constructor(data: any, graphModel: GraphModel) {
    super(data, graphModel);
  }

  setAttributes(): void {
    this.text.value = "";
    this.text.draggable = false;
    this.text.editable = false;
    this.rx = 24;
    this.ry = 24;
  }

  getNodeStyle() {
    const style = super.getNodeStyle();
    const state = this.properties.state;
    
    if(state === NodeStateEnum.history) {
      style.stroke = ColorEnum.historyColor;
      style.fill = `${ColorEnum.historyColor}10`;
    } else if(state === NodeStateEnum.active) {
      style.stroke = ColorEnum.activeColor;
      style.fill = `${ColorEnum.activeColor}10`;
    } else if(state === NodeStateEnum.error) {
      style.stroke = ColorEnum.errorColor;
      style.fill = `${ColorEnum.errorColor}10`;
    } else {
      style.stroke = ColorEnum.primaryColor;
      style.fill = `${ColorEnum.primaryColor}10`;
    }
    
    style.strokeWidth = 1.5;
    return style;
  }
}

class ForkView extends DiamondNode {
  private getForkIcon() {
    const { model } = this.props;
    const { x, y } = model;
    const style = model.getNodeStyle();
    const iconSize = 16;
    
    const halfSize = iconSize / 2;
    const thickness = 2;
    return h("g", {}, [
      h("line", {
        x1: x - halfSize,
        y1: y,
        x2: x + halfSize,
        y2: y,
        stroke: style.stroke,
        strokeWidth: thickness,
        strokeLinecap: "round"
      }),
      h("line", {
        x1: x,
        y1: y - halfSize,
        x2: x,
        y2: y + halfSize,
        stroke: style.stroke,
        strokeWidth: thickness,
        strokeLinecap: "round"
      })
    ]);
  }

  getResizeShape() {
    const { model } = this.props;
    const { x, y, width, height } = model;
    const style = model.getNodeStyle();
    return h("g", {}, [
      h("path", {
        ...style,
        d: `M ${x} ${y - height/2} L ${x + width/2} ${y} L ${x} ${y + height/2} L ${x - width/2} ${y} Z`
      }),
      this.getForkIcon()
    ]);
  }

  getShape() {
    return this.getResizeShape();
  }
}

export default {
  type: "fork",
  view: ForkView,
  model: ForkModel,
};
