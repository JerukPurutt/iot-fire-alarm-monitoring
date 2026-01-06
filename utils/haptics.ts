import * as Haptics from 'expo-haptics';

export function fireVibration() {
  Haptics.notificationAsync(
    Haptics.NotificationFeedbackType.Error
  );

  setTimeout(() => {
    Haptics.impactAsync(
      Haptics.ImpactFeedbackStyle.Heavy
    );
  }, 300);
}
