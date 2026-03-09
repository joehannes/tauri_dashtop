import { chatWidget } from './widgets/chatWidget';
import { emailWidget } from './widgets/emailWidget';
import { calendarWidget } from './widgets/calendarWidget';
import { daylightWidget } from './widgets/daylightWidget';
import { musicWidget } from './widgets/musicWidget';
import { aiAssistantWidget } from './widgets/aiAssistantWidget';
import { webviewWidget } from './widgets/webviewWidget';
import { announcementWidget } from './widgets/announcementWidget';

export const getWidgetCatalog = () => ({
  [chatWidget.id]: chatWidget,
  [emailWidget.id]: emailWidget,
  [calendarWidget.id]: calendarWidget,
  [daylightWidget.id]: daylightWidget,
  [musicWidget.id]: musicWidget,
  [aiAssistantWidget.id]: aiAssistantWidget,
  [webviewWidget.id]: webviewWidget,
  [announcementWidget.id]: announcementWidget
});
