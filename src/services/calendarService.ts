export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
}

export const calculateHebrewDayOffset = (date: Date): number => {
  return (date.getDay() + 6) % 7;
};

export const dimmingFactorBeforeEvent = (event: CalendarEvent, now = new Date()): number => {
  const minutes = (new Date(event.start).getTime() - now.getTime()) / 60000;
  if (minutes <= 0) return 0.8;
  if (minutes < 30) return 0.6;
  if (minutes < 120) return 0.3;
  return 0;
};
