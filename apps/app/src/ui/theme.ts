import { useColorScheme } from 'react-native';

const palette = {
  light: {
    background: '#FFFFFF',
    surface: '#F4F5F7',
    text: '#14161A',
    textMuted: '#5C6370',
    border: '#D9DCE1',
    primary: '#0B6E4F',
    onPrimary: '#FFFFFF',
    danger: '#B3261E',
    positive: '#0B6E4F',
    negative: '#B3261E',
  },
  dark: {
    background: '#121417',
    surface: '#1D2025',
    text: '#F2F3F5',
    textMuted: '#A3A9B3',
    border: '#343841',
    primary: '#4CC79A',
    onPrimary: '#06281D',
    danger: '#F2847C',
    positive: '#4CC79A',
    negative: '#F2847C',
  },
} as const;

export type Colors = { [K in keyof (typeof palette)['light']]: string };

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const radius = { sm: 6, md: 10, lg: 16 } as const;
export const typography = {
  title: { fontSize: 28, fontWeight: '700' },
  heading: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  label: { fontSize: 14, fontWeight: '500' },
  caption: { fontSize: 13, fontWeight: '400' },
} as const;

export type Theme = {
  scheme: 'light' | 'dark';
  colors: Colors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
};

export function getTheme(scheme: 'light' | 'dark'): Theme {
  return { scheme, colors: palette[scheme], spacing, radius, typography };
}

/** The theme for the device's current light or dark setting. */
export function useTheme(): Theme {
  return getTheme(useColorScheme() === 'dark' ? 'dark' : 'light');
}
