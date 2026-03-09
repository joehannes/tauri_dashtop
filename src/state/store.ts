import { create } from 'zustand';
import type { LayerDefinition, WidgetInstance } from '../types';

interface AppState {
  layers: LayerDefinition[];
  widgets: WidgetInstance[];
  addLayer: (layer: LayerDefinition) => void;
  addWidget: (widget: WidgetInstance) => void;
  updateWidgetPosition: (id: string, x: number, y: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  layers: [],
  widgets: [],
  addLayer: (layer) => set((state) => ({ layers: [...state.layers, layer] })),
  addWidget: (widget) => set((state) => ({ widgets: [...state.widgets, widget] })),
  updateWidgetPosition: (id, x, y) =>
    set((state) => ({
      widgets: state.widgets.map((w) => (w.id === id ? { ...w, x, y } : w))
    }))
}));
