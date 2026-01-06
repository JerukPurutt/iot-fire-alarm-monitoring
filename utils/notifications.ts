import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermission() {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export function triggerFireAlert(room: string, onWeb?: () => void) {
  if (Platform.OS === 'web') {
    onWeb?.(); 
    return;
  }

  Notifications.scheduleNotificationAsync({
    content: {
      title: '🔥 Alarm Kebakaran',
      body: `Terdeteksi asap tinggi di ${room}`,
      sound: 'default',
    },
    trigger: null,
  });
}
