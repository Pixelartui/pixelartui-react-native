import React, { useCallback } from 'react';
import {
  Text,
  View,
  type GestureResponderEvent,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import type { ButtonProps, ButtonSize, ButtonType } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { StyledPixelBox } from '../SharedComponent/StyledPixelBox';
import { useTheme } from '../../Theme/ThemeContext';
import { getContrastColor, handleCustomColor } from '../../Theme/helper';
import type { PixelArtTheme } from '../../Theme';

const getButtonSize = (size: ButtonSize, theme: PixelArtTheme) => {
  switch (size) {
    case 'small':
      return theme.button.size.small;
    case 'large':
      return theme.button.size.large;
    default:
      return theme.button.size.medium;
  }
};

const getButtonColor = (type: ButtonType, theme: PixelArtTheme) => {
  switch (type) {
    case 'outline':
      return theme.button.color.outline?.normal;
    default:
      return theme.button.color.main?.normal;
  }
};

export const Button: React.FC<ButtonProps> = ({
  text,
  buttonSize = 'medium',
  buttonType = 'main',
  fullwidth,
  round,
  backgroundColor,
  disabled,
  onPress,
  width,
  height,
  buttonStyle = 'dark',
}) => {
  const theme = useTheme();

  const handleOnPress = useCallback(
    (event: GestureResponderEvent) => {
      if (disabled) return;
      onPress(event);
    },
    [disabled, onPress]
  );

  const sizeConfig = getButtonSize(buttonSize, theme);
  const colorConfig = getButtonColor(buttonType, theme);

  const getBackground = () => {
    if (disabled) return theme.general.color.disabled;
    if (backgroundColor) {
      return buttonType === 'outline'
        ? 'transparent'
        : handleCustomColor(backgroundColor).customPrimaryColor;
    }
    return colorConfig?.primary;
  };

  const getFontColor = () => {
    const bgColor = backgroundColor
      ? handleCustomColor(backgroundColor).customPrimaryColor
      : colorConfig?.primary;
    const fontColors = disabled
      ? {
          bright: theme.general.color.fontLight,
          dark: theme.general.color.fontLight,
        }
      : colorConfig?.font;
    if (!bgColor || !fontColors) return theme.general.color.font;
    return getContrastColor(bgColor, fontColors.bright, fontColors.dark);
  };

  const innerStyle: ViewStyle = {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: getBackground(),
  };

  const textStyle: TextStyle = {
    color: getFontColor(),
    fontSize: sizeConfig.fontSize,
  };

  const pixelBoxBgColor = disabled
    ? theme.general.color.disabled
    : backgroundColor ?? undefined;

  return (
    <StyledContainer
      testID="qa-button"
      fullwidth={fullwidth}
      onPress={handleOnPress}
    >
      <StyledPixelBox
        pixelStyle={buttonStyle}
        disabled={disabled}
        backgroundColor={pixelBoxBgColor}
        round={round}
        width={width ?? sizeConfig.width}
        height={height ?? sizeConfig.height}
        fullwidth={fullwidth}
      >
        <View style={innerStyle}>
          <Text style={textStyle}>{text}</Text>
        </View>
      </StyledPixelBox>
    </StyledContainer>
  );
};
