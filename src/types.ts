export type LayerType = 'wallpaper' | 'effects' | 'widget';

export interface LayerDefinition {
  id: string;
  type: LayerType;
  zIndex: number;
  enabled: boolean;
}

export interface WidgetInstance {
  id: string;
  widgetType: string;
  x: number;
  y: number;
  width: number;
  height: number;
  svgTemplate: string;
}
