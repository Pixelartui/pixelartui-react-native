import React from 'react';
import {
  View,
  Text,
  Image,
  type ViewStyle,
  type TextStyle,
  type ImageStyle,
} from 'react-native';
import type { AvatarProps, AvatarSize } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { useTheme } from '../../Theme/ThemeContext';

const sizeMap: Record<AvatarSize, number> = {
  small: 32,
  medium: 48,
  large: 64,
};

const fontSizeMap: Record<AvatarSize, number> = {
  small: 14,
  medium: 18,
  large: 24,
};

export const Avatar: React.FC<AvatarProps> = ({
  source,
  alt = '',
  initials,
  size = 'medium',
  backgroundColor,
}) => {
  const theme = useTheme();
  const dim = sizeMap[size];

  const containerStyle: ViewStyle = {
    alignItems: 'center',
    justifyContent: 'center',
    width: dim,
    height: dim,
    borderWidth: 2,
    borderColor: theme.general.color.dark,
    backgroundColor: backgroundColor ?? theme.general.color.primary,
    overflow: 'hidden',
  };

  const imageStyle: ImageStyle = {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  };

  const initialsStyle: TextStyle = {
    fontSize: fontSizeMap[size],
    fontWeight: 'bold',
    color: theme.general.color.fontLight,
    textTransform: 'uppercase',
  };

  return (
    <StyledContainer testID="qa-avatar">
      <View
        style={containerStyle}
        accessibilityLabel={alt || initials || 'Avatar'}
        accessibilityRole="image"
      >
        {source ? (
          <Image source={source} style={imageStyle} accessibilityLabel={alt} />
        ) : (
          <Text style={initialsStyle}>{initials || '?'}</Text>
        )}
      </View>
    </StyledContainer>
  );
};
