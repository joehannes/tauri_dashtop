import { invoke } from '@tauri-apps/api/core';

export const tauri = {
  setAutostart: (enabled: boolean) => invoke('set_autostart', { enabled }),
  attachDesktopLayer: () => invoke('attach_desktop_layer'),
  setIconPassthrough: (enabled: boolean) => invoke('set_icon_passthrough', { enabled }),
  secureSet: (key: string, value: string) => invoke('secure_set', { key, value }),
  secureGet: (key: string) => invoke<string | null>('secure_get', { key }),
  pollPrivateRepo: () => invoke('poll_private_repo'),
  notify: (title: string, body: string) => invoke('send_native_notification', { title, body })
};
