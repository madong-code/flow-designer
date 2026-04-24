// Transition.ts - 美化后的连接线
import { PolylineEdge, PolylineEdgeModel } from "@logicflow/core";
import { ColorEnum, NodeStateEnum } from "../types/enums";

class TransitionModel extends PolylineEdgeModel {

  getEdgeStyle() {
    const theme = this.graphModel.props.theme;
    const style = super.getEdgeStyle();
    
    if(this.properties.state == NodeStateEnum.history) {
      style.stroke = theme.historyColor || ColorEnum.historyColor;
    } else if(this.properties.state == NodeStateEnum.active) {
      style.stroke = theme.activeColor || ColorEnum.activeColor;
    } else {
      style.stroke = theme.edgePrimaryColor || ColorEnum.edgePrimaryColor;
    }
    
    // 边的样式美化
    style.strokeWidth = 2;
    style.strokeLinecap = "round";
    style.strokeLinejoin = "round";
    
    return style;
  }

  // 添加箭头样式美化
  getArrowStyle() {
    const style = super.getArrowStyle();
    const theme = this.graphModel.props.theme;
    
    if(this.properties.state == NodeStateEnum.history) {
      style.stroke = theme.historyColor || ColorEnum.historyColor;
      style.fill = theme.historyColor || ColorEnum.historyColor;
    } else if(this.properties.state == NodeStateEnum.active) {
      style.stroke = theme.activeColor || ColorEnum.activeColor;
      style.fill = theme.activeColor || ColorEnum.activeColor;
    } else {
      style.stroke = theme.edgePrimaryColor || ColorEnum.edgePrimaryColor;
      style.fill = theme.edgePrimaryColor || ColorEnum.edgePrimaryColor;
    }
    
    return style;
  }
  
  // 文本样式美化
  getTextStyle() {
    const style = super.getTextStyle();
    style.fontSize = 12;
    return style;
  }
}

class TransitionEdge extends PolylineEdge {

}

export default {
  type: "transition",
  view: TransitionEdge,
  model: TransitionModel
}
