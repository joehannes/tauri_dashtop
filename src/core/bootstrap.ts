import { initializeLayerEngine } from '../layers/layerEngine';
import { initializeMarketplace } from '../marketplace/marketplaceService';
import { initializeIntegrations } from '../integrations';
import { initializeUI } from '../ui/appShell';
import { startAnnouncementPolling } from '../services/announcementService';
import { startWallpaperScheduler } from '../services/wallpaperService';
import { initializeTourEngine } from '../services/tourService';

export const bootstrapApp = async (): Promise<void> => {
  initializeUI();
  initializeLayerEngine();
  initializeIntegrations();
  await initializeMarketplace();
  startWallpaperScheduler();
  startAnnouncementPolling();
  initializeTourEngine();
};
