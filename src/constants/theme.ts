export const colors = {
  dark: {
    bg: '#0a0a0a',
    card: '#1a1a1a',
    border: '#2a2a2a',
  },
  neon: {
    blue: '#00d4ff',
    purple: '#b300ff',
    pink: '#ff00ea',
    green: '#00ff88',
    orange: '#ff6b00',
    cyan: '#00ffff',
  },
  mafia: '#ff0055',
  citizen: '#00d4ff',
  white: '#ffffff',
  gray: '#888888',
  lightGray: '#aaaaaa',
};

export const gradients = {
  blue: ['#00d4ff', '#0066ff'],
  purple: ['#b300ff', '#7000ff'],
  pink: ['#ff00ea', '#ff0066'],
  orange: ['#ff6b00', '#ff3300'],
  cyan: ['#00ffff', '#00cccc'],
  mafia: ['#ff0055', '#cc0044'],
  citizen: ['#00d4ff', '#00aacc'],
  greenBlue: ['#00ff88', '#00d4ff'],
  purplePink: ['#b300ff', '#ff00ea'],
};

export const typography = {
  fonts: {
    regular: 'Vazirmatn-Regular',
    bold: 'Vazirmatn-Bold',
    black: 'Vazirmatn-Black',
    headingRegular: 'Estedad-Regular',
    headingBold: 'Estedad-Bold',
    headingBlack: 'Estedad-Black',
  },
  sizes: {
    hero: 64,
    h1: 48,
    h2: 40,
    h3: 32,
    h4: 24,
    h5: 20,
    body: 16,
    small: 14,
    tiny: 12,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const shadows = {
  glow: {
    blue: {
      shadowColor: colors.neon.blue,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.5,
      shadowRadius: 20,
      elevation: 10,
    },
    purple: {
      shadowColor: colors.neon.purple,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.5,
      shadowRadius: 20,
      elevation: 10,
    },
    pink: {
      shadowColor: colors.neon.pink,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.5,
      shadowRadius: 20,
      elevation: 10,
    },
    mafia: {
      shadowColor: colors.mafia,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.6,
      shadowRadius: 25,
      elevation: 12,
    },
    citizen: {
      shadowColor: colors.citizen,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.6,
      shadowRadius: 25,
      elevation: 12,
    },
  },
  card: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 8,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.5,
      shadowRadius: 16,
      elevation: 12,
    },
  },
};

export const animations = {
  timing: {
    instant: 0,
    fast: 200,
    normal: 300,
    slow: 500,
    verySlow: 800,
  },
  spring: {
    gentle: {
      tension: 50,
      friction: 7,
    },
    bouncy: {
      tension: 100,
      friction: 8,
    },
    snappy: {
      tension: 150,
      friction: 10,
    },
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  round: 9999,
};
