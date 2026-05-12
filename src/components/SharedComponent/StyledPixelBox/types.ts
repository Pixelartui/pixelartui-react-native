import type { StyleProp, ViewStyle } from 'react-native';

export type StyledPixelBoxStyle = 'dark' | 'light';

export interface StyledPixelBoxProps {
  children: React.ReactNode;
  error?: boolean;
  pixelStyle?: StyledPixelBoxStyle;
  disabled?: boolean;
  backgroundColor?: string;
  round?: boolean;
  height?: number;
  width?: number;
  fullwidth?: boolean;
  style?: StyleProp<ViewStyle>;
}
