import { useAppStore } from '../state/store';
import { renderWallpaperLayer } from './wallpaperLayer';
import { renderEffectsLayer } from './effectsLayer';
import { renderWidgetLayer } from './widgetLayer';

export const initializeLayerEngine = (): void => {
  const { addLayer } = useAppStore.getState();
  addLayer({ id: 'wallpaper-base', type: 'wallpaper', zIndex: 1, enabled: true });
  addLayer({ id: 'effects-base', type: 'effects', zIndex: 2, enabled: true });
  addLayer({ id: 'widgets-base', type: 'widget', zIndex: 3, enabled: true });

  renderWallpaperLayer();
  renderEffectsLayer();
  renderWidgetLayer();
};
