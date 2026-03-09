const UNSPLASH_ENDPOINT = 'https://source.unsplash.com/random/1920x1080?nature';
const PEXELS_ENDPOINT = 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg';

export const getRandomUnsplashWallpaper = async (): Promise<string> => UNSPLASH_ENDPOINT;
export const getRandomPexelsWallpaper = async (): Promise<string> => PEXELS_ENDPOINT;
