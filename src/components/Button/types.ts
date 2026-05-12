import type { GestureResponderEvent } from 'react-native';
import type { StyledPixelBoxStyle } from '../SharedComponent/StyledPixelBox/types';

export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonType = 'main' | 'outline';
export type ButtonStyle = StyledPixelBoxStyle;

export interface ButtonProps {
  text: string;
  buttonSize: ButtonSize;
  buttonType: ButtonType;
  buttonStyle?: ButtonStyle;
  fullwidth?: boolean;
  round?: boolean;
  backgroundColor?: string;
  disabled?: boolean;
  width?: number;
  height?: number;
  onPress: (event: GestureResponderEvent) => void;
}
