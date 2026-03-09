export const setupMusicProviders = (): void => {
  window.dispatchEvent(
    new CustomEvent('music:providers-ready', {
      detail: ['spotify-web-api', 'youtube-music', 'custom-stream-url']
    })
  );
};
