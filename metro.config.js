const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add support for react-native-svg on web
config.resolver.sourceExts = [
  ...config.resolver.sourceExts,
  'svg'
];

module.exports = config;
