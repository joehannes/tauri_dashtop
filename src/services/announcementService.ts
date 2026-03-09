import { tauri } from '../core/tauri';

export const startAnnouncementPolling = (): void => {
  window.setInterval(async () => {
    const announcement = await tauri.pollPrivateRepo();
    if (announcement) {
      await tauri.notify('New Announcement', 'A private announcement was received.');
    }
  }, 5 * 60 * 1000);
};
