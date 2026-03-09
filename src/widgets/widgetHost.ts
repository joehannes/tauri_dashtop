import { useAppStore } from '../state/store';
import { getWidgetCatalog } from './widgetRegistry';

export const renderWidgetHost = (): void => {
  const host = document.getElementById('widgets-layer');
  if (!host) return;

  const catalog = getWidgetCatalog();
  const { addWidget } = useAppStore.getState();

  Object.values(catalog).forEach((widget, index) => {
    addWidget({
      id: widget.id,
      widgetType: widget.id,
      x: 30 + index * 40,
      y: 30 + index * 30,
      width: 240,
      height: 160,
      svgTemplate: widget.svg
    });

    const container = document.createElement('div');
    container.className = 'widget-instance';
    container.style.left = `${30 + index * 40}px`;
    container.style.top = `${30 + index * 30}px`;
    container.innerHTML = widget.svg;
    host.appendChild(container);
  });
};
