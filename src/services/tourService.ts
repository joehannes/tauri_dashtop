interface TourStep {
  id: string;
  selector: string;
  text: string;
}

const firstLaunchTour: TourStep[] = [
  { id: 'tray', selector: '#app', text: 'Dashtop runs from tray and background layer.' },
  { id: 'widgets', selector: '#widgets-layer', text: 'Drag and resize SVG widgets here.' }
];

export const initializeTourEngine = (): void => {
  const seen = localStorage.getItem('tour:first-launch');
  if (seen) return;
  console.table(firstLaunchTour);
  localStorage.setItem('tour:first-launch', '1');
};
