import type { ReactNode } from 'react';
import type { StyledPixelBoxStyle } from '../SharedComponent/StyledPixelBox/types';

export type AccordionStyle = StyledPixelBoxStyle;

export interface AccordionItem {
  title: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenIndexes?: number[];
  accordionStyle?: AccordionStyle;
  backgroundColor?: string;
  onChange?: (openIndexes: number[]) => void;
}
