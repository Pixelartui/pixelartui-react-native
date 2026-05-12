import type { ReactNode } from 'react';
import type { StyledPixelBoxStyle } from '../SharedComponent/StyledPixelBox/types';

export interface SelectOption {
  label: string | ReactNode;
  value: string;
}

export type SelectType = 'main' | 'inline';
export type SelectStyle = StyledPixelBoxStyle;

export interface SelectProps {
  type: SelectType;
  backgroundColor?: string;
  options: SelectOption[];
  display: string;
  selectName: string;
  selectLabel: string;
  noLabel?: boolean;
  disabled?: boolean;
  error?: boolean;
  selectStyle?: SelectStyle;
  width?: number;
  height?: number;
  fullwidth?: boolean;
  onChange?: (value: string) => void;
}
