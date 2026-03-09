export const createWallpaperCanvas = (id: string): HTMLCanvasElement => {
  const layer = document.getElementById(id) ?? document.body;
  const canvas = document.createElement('canvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  layer.appendChild(canvas);
  return canvas;
};
