export type OAuthProvider = 'google' | 'microsoft' | 'apple' | 'facebook' | 'whatsapp';

export const setupOAuthProviders = (): void => {
  const providers: OAuthProvider[] = ['google', 'microsoft', 'apple', 'facebook', 'whatsapp'];
  window.dispatchEvent(new CustomEvent('oauth:providers-ready', { detail: providers }));
};
