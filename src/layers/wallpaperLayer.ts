import { createWallpaperCanvas } from '../ui/canvas';

export const renderWallpaperLayer = (): void => {
  const canvas = createWallpaperCanvas('wallpaper-layer');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#0f172a');
  gradient.addColorStop(1, '#1e293b');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
};
