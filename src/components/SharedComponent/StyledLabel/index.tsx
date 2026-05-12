import React from 'react';
import { Text, type TextStyle } from 'react-native';
import type { StyledLabelProps } from './types';
import { useTheme } from '../../../Theme/ThemeContext';

export const StyledLabel: React.FC<StyledLabelProps> = ({
  text,
  noLabel,
  labelStyle = 'dark',
}) => {
  const theme = useTheme();

  if (noLabel) return null;

  const textStyleObj: TextStyle = {
    padding: 5,
    color:
      labelStyle === 'dark'
        ? theme.general.color.font
        : theme.general.color.fontLight,
  };

  return <Text style={textStyleObj}>{text}</Text>;
};
