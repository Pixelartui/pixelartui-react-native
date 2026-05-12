import type { ReactNode } from 'react';
import type { StyledPixelBoxStyle } from '../SharedComponent/StyledPixelBox/types';

export type CardStyle = StyledPixelBoxStyle;

export interface CardProps {
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  cardStyle?: CardStyle;
  backgroundColor?: string;
}
