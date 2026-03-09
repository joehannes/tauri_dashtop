import { getRandomUnsplashWallpaper, getRandomPexelsWallpaper } from '../integrations/wallpaperProviders';

const ROTATION_MS = 10 * 60 * 1000;

export const startWallpaperScheduler = (): void => {
  const rotate = async (): Promise<void> => {
    const source = Math.random() > 0.5 ? 'unsplash' : 'pexels';
    const url = source === 'unsplash' ? await getRandomUnsplashWallpaper() : await getRandomPexelsWallpaper();
    document.body.style.backgroundImage = `url(${url})`;
    document.body.style.backgroundSize = 'cover';
  };

  void rotate();
  window.setInterval(() => void rotate(), ROTATION_MS);
};
