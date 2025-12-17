import * as Font from 'expo-font';

export const loadFonts = async () => {
  await Font.loadAsync({
    'Vazirmatn-Regular': require('../../assets/fonts/Vazirmatn-Regular.ttf'),
    'Vazirmatn-Bold': require('../../assets/fonts/Vazirmatn-Bold.ttf'),
    'Vazirmatn-Black': require('../../assets/fonts/Vazirmatn-Black.ttf'),
    'Estedad-Regular': require('../../assets/fonts/Estedad-Regular.ttf'),
    'Estedad-Bold': require('../../assets/fonts/Estedad-Bold.ttf'),
    'Estedad-Black': require('../../assets/fonts/Estedad-Black.ttf'),
  });
};

