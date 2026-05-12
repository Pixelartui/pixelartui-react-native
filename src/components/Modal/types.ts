import type { ReactNode } from 'react';
import type { GestureResponderEvent } from 'react-native';
import type { StyledPixelBoxStyle } from '../SharedComponent/StyledPixelBox/types';

export interface ActionText {
  left: string;
  right: string;
}

export type ModalStyle = StyledPixelBoxStyle;

export interface ModalProps {
  backgroundColor?: string;
  open: boolean;
  header?: string;
  customHeader?: ReactNode;
  actionButtons?: ActionText;
  customAction?: ReactNode;
  children?: ReactNode;
  disabled?: boolean;
  name: string;
  modalStyle?: ModalStyle;
  width?: number;
  height?: number;
  onPressButtonLeft?: (e: GestureResponderEvent) => void;
  onPressButtonRight?: (e: GestureResponderEvent) => void;
  handleClose?: (e: GestureResponderEvent) => void;
}
