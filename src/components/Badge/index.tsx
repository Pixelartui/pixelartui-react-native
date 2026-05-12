import React from 'react';
import {
  View,
  Text,
  Pressable,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import type { BadgeProps, BadgeSize } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { StyledPixelBox } from '../SharedComponent/StyledPixelBox';
import { useTheme } from '../../Theme/ThemeContext';

const variantColorMap: Record<string, string> = {
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
};

const fontSizeMap: Record<BadgeSize, number> = {
  small: 10,
  medium: 12,
  large: 14,
};

const paddingMap: Record<BadgeSize, [number, number]> = {
  small: [2, 6],
  medium: [3, 8],
  large: [4, 10],
};

export const Badge: React.FC<BadgeProps> = ({
  text,
  size = 'medium',
  variant = 'primary',
  badgeStyle = 'dark',
  dismissible = false,
  onDismiss,
}) => {
  const theme = useTheme();

  const getVariantColor = () =>
    variantColorMap[variant] || theme.general.color.primary;

  const wrapperStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    gap: size === 'small' ? 4 : size === 'large' ? 8 : 6,
  };

  const [pv, ph] = paddingMap[size];

  const textStyle: TextStyle = {
    fontSize: fontSizeMap[size],
    fontWeight: '600',
    paddingVertical: pv,
    paddingHorizontal: ph,
    color: getVariantColor(),
  };

  const dismissStyle: TextStyle = {
    fontSize: size === 'small' ? 12 : size === 'large' ? 16 : 14,
    lineHeight: size === 'small' ? 14 : size === 'large' ? 18 : 16,
    opacity: 0.7,
  };

  return (
    <StyledContainer testID="qa-badge">
      <View style={wrapperStyle}>
        <StyledPixelBox
          pixelStyle={badgeStyle}
          backgroundColor={getVariantColor()}
          round
        >
          <Text style={textStyle}>{text}</Text>
        </StyledPixelBox>
        {dismissible ? (
          <Pressable
            onPress={onDismiss}
            accessibilityLabel="Dismiss badge"
            accessibilityRole="button"
          >
            <Text style={dismissStyle}>{'×'}</Text>
          </Pressable>
        ) : null}
      </View>
    </StyledContainer>
  );
};
