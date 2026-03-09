export const widgetSvgTemplate = (title: string): string => `
<svg viewBox="0 0 320 200" class="widget-svg" data-widget="${title}">
  <g id="base" class="zone-base"><rect x="0" y="0" width="320" height="200" rx="18" /></g>
  <g id="surface" class="zone-surface"><rect x="8" y="8" width="304" height="184" rx="14" /></g>
  <g id="content" class="zone-content"><text x="20" y="40">${title}</text></g>
  <g id="interactive" class="zone-interactive"><rect x="10" y="150" width="300" height="40" rx="10" /></g>
  <g id="overlay" class="zone-overlay"></g>
  <g id="state" class="zone-state"><circle cx="290" cy="30" r="8" /></g>
</svg>`;
