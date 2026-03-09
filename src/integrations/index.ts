import { setupOAuthProviders } from './oauthProviders';
import { setupCalendarProviders } from './calendarProviders';
import { setupMusicProviders } from './musicProviders';

export const initializeIntegrations = (): void => {
  setupOAuthProviders();
  setupCalendarProviders();
  setupMusicProviders();
};
