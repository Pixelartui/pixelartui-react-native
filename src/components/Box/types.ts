import type { ReactNode } from 'react';
import type { StyledPixelBoxStyle } from '../SharedComponent/StyledPixelBox/types';

export type BoxStyle = StyledPixelBoxStyle;

export interface BoxProps {
  children: ReactNode;
  backgroundColor?: string;
  boxStyle?: BoxStyle;
  width?: number;
  height?: number;
  fullwidth?: boolean;
}
