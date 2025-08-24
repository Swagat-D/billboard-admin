// Professional Color Palette for Billboard Detection App
export interface ColorPalette {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
}

export interface Colors {
  primary: ColorPalette;
  secondary: ColorPalette;
  success: string;
  warning: string;
  error: string;
  info: string;
  gray: ColorPalette;
  background: string;
  surface: string;
  text: {
    primary: string;
    secondary: string;
    disabled: string;
    hint: string;
    inverse: string;
  };
  billboard: {
    detection: string;
    violation: string;
    compliance: string;
    pending: string;
    approved: string;
    rejected: string;
  };
  gamification: {
    points: string;
    badge: string;
    achievement: string;
    leaderboard: string;
  };
}

export const COLORS: Colors = {
  // Primary Colors - Authority Blue Theme
  primary: {
    50: '#E8F5E8',
    100: '#C8E6C9',
    200: '#A5D6A7',
    300: '#81C784',
    400: '#66BB6A',
    500: '#4CAF50', // Main secondary - Civic Green
    600: '#43A047',
    700: '#388E3C',
    800: '#2E7D32',
    900: '#1B5E20',
  },
  
  // Secondary Colors - Civic Green
  secondary: {
    50: '#E8F5E8',
    100: '#C8E6C9',
    200: '#A5D6A7',
    300: '#81C784',
    400: '#66BB6A',
    500: '#4CAF50', // Main secondary - Civic Green
    600: '#43A047',
    700: '#388E3C',
    800: '#2E7D32',
    900: '#1B5E20',
  },

  // Status Colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',

  // Neutral Colors
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },

  // Semantic Colors
  background: '#FFFFFF',
  surface: '#FFFFFF',
  text: {
    primary: '#212121',
    secondary: '#757575',
    disabled: '#BDBDBD',
    hint: '#9E9E9E',
    inverse: '#FFFFFF',
  },
  
  // Billboard specific colors
  billboard: {
    detection: '#E3F2FD',
    violation: '#FFEBEE',
    compliance: '#E8F5E8',
    pending: '#FFF3E0',
    approved: '#E8F5E8',
    rejected: '#FFEBEE',
  },
  
  // Gamification colors
  gamification: {
    points: '#FFD700',
    badge: '#FF6B35',
    achievement: '#9C27B0',
    leaderboard: '#FF9800',
  },
};