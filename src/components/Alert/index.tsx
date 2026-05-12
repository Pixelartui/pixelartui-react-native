import React from 'react';
import {
  View,
  Text,
  Pressable,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import type { AlertProps, AlertVariant } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { StyledPixelBox } from '../SharedComponent/StyledPixelBox';
import { useTheme } from '../../Theme/ThemeContext';

const variantColorMap: Record<AlertVariant, string> = {
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
};

export const Alert: React.FC<AlertProps> = ({
  message,
  variant = 'info',
  title,
  dismissible = false,
  alertStyle = 'dark',
  onDismiss,
}) => {
  const theme = useTheme();

  const innerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    paddingHorizontal: 16,
    width: '100%',
    backgroundColor: variantColorMap[variant] + '20',
  };

  const contentStyle: ViewStyle = {
    flex: 1,
    gap: 4,
  };

  const titleStyle: TextStyle = {
    fontSize: 16,
    fontWeight: 'bold',
    color: variantColorMap[variant],
  };

  const messageStyle: TextStyle = {
    fontSize: 14,
    color: theme.general.color.font,
  };

  const dismissStyle: TextStyle = {
    fontSize: 18,
    fontWeight: 'bold',
    color: variantColorMap[variant],
    lineHeight: 20,
  };

  return (
    <StyledContainer testID="qa-alert">
      <StyledPixelBox
        pixelStyle={alertStyle}
        backgroundColor={variantColorMap[variant]}
        fullwidth
      >
        <View style={innerStyle}>
          <View style={contentStyle}>
            {title ? <Text style={titleStyle}>{title}</Text> : null}
            <Text style={messageStyle}>{message}</Text>
          </View>
          {dismissible ? (
            <Pressable
              onPress={onDismiss}
              accessibilityLabel="Dismiss alert"
              accessibilityRole="button"
            >
              <Text style={dismissStyle}>x</Text>
            </Pressable>
          ) : null}
        </View>
      </StyledPixelBox>
    </StyledContainer>
  );
};
