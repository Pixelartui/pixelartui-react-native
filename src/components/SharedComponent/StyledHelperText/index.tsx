import React from 'react';
import { View, Text, type ViewStyle, type TextStyle } from 'react-native';
import type { StyledHelperTextProps } from './types';
import { useTheme } from '../../../Theme/ThemeContext';

export const StyledHelperText: React.FC<StyledHelperTextProps> = ({
  helperText,
  error,
  textStyle = 'dark',
}) => {
  const theme = useTheme();

  const wrapperStyle: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
  };

  const getColor = () => {
    if (textStyle === 'dark') {
      return error ? '#ff6060' : theme.general.color.font;
    }
    return error ? 'red' : theme.general.color.fontLight;
  };

  const contentStyle: TextStyle = {
    fontSize: 12,
    color: getColor(),
  };

  return (
    <View style={wrapperStyle}>
      <Text style={contentStyle}>{helperText}</Text>
    </View>
  );
};
