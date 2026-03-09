export const initializeUI = (): void => {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div id="desktop-layer">
      <div id="wallpaper-layer" class="layer"></div>
      <div id="effects-layer" class="layer"></div>
      <div id="widgets-layer" class="layer"></div>
    </div>
  `;
};
