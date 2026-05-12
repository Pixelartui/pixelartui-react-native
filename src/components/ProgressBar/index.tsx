import React from 'react';
import { View, Text, type ViewStyle, type TextStyle } from 'react-native';
import type { ProgressBarProps } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { useTheme } from '../../Theme/ThemeContext';

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showValue = false,
  backgroundColor,
  fillColor,
}) => {
  const theme = useTheme();
  const clampedValue = Math.min(Math.max(value, 0), max);
  const percentage = (clampedValue / max) * 100;

  const containerStyle: ViewStyle = {
    gap: 6,
    width: '100%',
  };

  const labelStyle: TextStyle = {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.general.color.font,
  };

  const trackStyle: ViewStyle = {
    width: '100%',
    height: 24,
    backgroundColor: backgroundColor ?? theme.general.color.light,
    borderWidth: 2,
    borderColor: theme.general.color.dark,
    overflow: 'hidden',
  };

  const fillStyle: ViewStyle = {
    height: '100%',
    width: `${percentage}%`,
    backgroundColor: fillColor ?? theme.general.color.primary,
  };

  const valueStyle: TextStyle = {
    fontSize: 12,
    color: theme.general.color.font,
    textAlign: 'right',
  };

  return (
    <StyledContainer testID="qa-progress-bar" fullwidth>
      <View
        style={containerStyle}
        accessibilityRole="progressbar"
        accessibilityValue={{
          min: 0,
          max,
          now: clampedValue,
        }}
        accessibilityLabel={label ?? 'Progress'}
      >
        {label ? <Text style={labelStyle}>{label}</Text> : null}
        <View style={trackStyle}>
          <View style={fillStyle} />
        </View>
        {showValue ? (
          <Text style={valueStyle}>{Math.round(percentage)}%</Text>
        ) : null}
      </View>
    </StyledContainer>
  );
};
