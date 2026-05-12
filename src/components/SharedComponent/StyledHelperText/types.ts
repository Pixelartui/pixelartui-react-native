import type { StyledPixelBoxStyle } from '../StyledPixelBox/types';

export type StyledHelperTextStyle = StyledPixelBoxStyle;

export interface StyledHelperTextProps {
  helperText?: string;
  error?: boolean;
  textStyle?: StyledHelperTextStyle;
}
