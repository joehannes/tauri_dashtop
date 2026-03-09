export const setupCalendarProviders = (): void => {
  window.dispatchEvent(
    new CustomEvent('calendar:providers-ready', {
      detail: ['google-calendar', 'outlook-calendar', 'apple-calendar']
    })
  );
};
