import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

const isWeb = Platform.OS === 'web';

export const triggerLight = () => {
  if (!isWeb) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }
};

export const triggerMedium = () => {
  if (!isWeb) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }
};

export const triggerHeavy = () => {
  if (!isWeb) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  }
};

export const triggerSuccess = () => {
  if (!isWeb) {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }
};
