import type { StyledPixelBoxStyle } from '../SharedComponent/StyledPixelBox/types';

export type RadioType = 'main' | 'inline';
export type RadioStyle = StyledPixelBoxStyle;

export interface RadioProps {
  label: string;
  type: RadioType;
  name: string;
  value: string;
  defaultChecked?: boolean;
  checked?: boolean;
  noLabel?: boolean;
  backgroundColor?: string;
  radioStyle?: RadioStyle;
  disabled?: boolean;
  onChange?: (value: string) => void;
}
