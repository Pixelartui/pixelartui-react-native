import React, { useMemo } from 'react';
import { View, type ViewStyle } from 'react-native';
import type { StyledPixelBoxProps } from './types';
import { useTheme } from '../../../Theme/ThemeContext';
import { adjust, handleCustomColor } from '../../../Theme/helper';

const PIXEL_SIZE = 3;

const usePixelBoxColors = (
  error?: boolean,
  backgroundColor?: string,
  disabled?: boolean
) => {
  const theme = useTheme();

  return useMemo(() => {
    const getSecondary = () => {
      if (disabled) return adjust(theme.general.color.disabled, 40);
      if (error) return adjust('#ff0000', 40);
      if (backgroundColor)
        return handleCustomColor(backgroundColor).customSecondaryColor;
      return (
        theme.textInput.color.main?.normal?.secondary ??
        theme.general.color.secondary
      );
    };

    const getTertiary = () => {
      if (disabled) return adjust(theme.general.color.disabled, -30);
      if (error) return adjust('#ff0000', -30);
      if (backgroundColor)
        return handleCustomColor(backgroundColor).customTertiaryColor;
      return (
        theme.textInput.color.main?.normal?.tertiary ??
        theme.general.color.tertiary
      );
    };

    return { secondary: getSecondary(), tertiary: getTertiary() };
  }, [theme, error, backgroundColor, disabled]);
};

export const StyledPixelBox: React.FC<StyledPixelBoxProps> = ({
  children,
  error,
  pixelStyle = 'dark',
  disabled,
  backgroundColor,
  round,
  height,
  width,
  fullwidth,
  style,
}) => {
  const theme = useTheme();
  const { secondary, tertiary } = usePixelBoxColors(
    error,
    backgroundColor,
    disabled
  );

  const borderColor =
    pixelStyle === 'dark'
      ? theme.general.color.dark
      : theme.general.color.light;

  const sideStyle = (): ViewStyle => ({
    justifyContent: 'center',
    alignItems: 'center',
  });

  const sideFirstStyle: ViewStyle = {
    width: PIXEL_SIZE,
    backgroundColor: borderColor,
    alignSelf: 'center',
    height: round ? '60%' : '70%',
  };

  const sideSecondStyle = (): ViewStyle => ({
    width: PIXEL_SIZE,
    borderTopWidth: PIXEL_SIZE,
    borderBottomWidth: PIXEL_SIZE,
    borderTopColor: borderColor,
    borderBottomColor: borderColor,
    alignSelf: 'center',
    height: round ? '70%' : '80%',
  });

  const sideSecondInnerLeft: ViewStyle = {
    width: '100%',
    flex: 1,
    borderBottomWidth: PIXEL_SIZE,
    borderBottomColor: tertiary,
    backgroundColor: secondary,
  };

  const sideSecondInnerRight: ViewStyle = {
    width: '100%',
    flex: 1,
    borderTopWidth: PIXEL_SIZE,
    borderTopColor: secondary,
    backgroundColor: tertiary,
  };

  const roundThirdInnerLeft: ViewStyle = {
    width: '100%',
    flex: 1,
    borderTopWidth: PIXEL_SIZE,
    borderTopColor: secondary,
    backgroundColor: 'transparent',
    borderBottomWidth: PIXEL_SIZE,
    borderBottomColor: tertiary,
  };

  const roundThirdInnerRight: ViewStyle = {
    width: '100%',
    flex: 1,
    borderTopWidth: PIXEL_SIZE,
    borderTopColor: secondary,
    borderBottomWidth: PIXEL_SIZE,
    borderBottomColor: tertiary,
    backgroundColor: 'transparent',
  };

  const wrapperStyle: ViewStyle = {
    flexDirection: 'row',
    ...(height != null ? { height } : {}),
    ...(fullwidth ? { width: '100%' } : width != null ? { width } : {}),
  };

  const contentOuterStyle: ViewStyle = {
    flex: 1,
    borderTopWidth: PIXEL_SIZE,
    borderBottomWidth: PIXEL_SIZE,
    borderTopColor: borderColor,
    borderBottomColor: borderColor,
  };

  const contentInnerStyle: ViewStyle = {
    flex: 1,
    borderTopWidth: PIXEL_SIZE,
    borderBottomWidth: PIXEL_SIZE,
    borderTopColor: secondary,
    borderBottomColor: tertiary,
    flexDirection: 'row',
    alignItems: 'center',
  };

  const renderSide = (position: 'left' | 'right') => (
    <View style={sideStyle()}>
      {round ? (
        <>
          {position === 'left' && (
            <>
              <View style={sideFirstStyle} />
              <View style={sideSecondStyle()}>
                <View style={sideSecondInnerLeft} />
              </View>
              <View style={sideSecondStyle()}>
                <View style={roundThirdInnerLeft} />
              </View>
            </>
          )}
          {position === 'right' && (
            <>
              <View style={sideSecondStyle()}>
                <View style={roundThirdInnerRight} />
              </View>
              <View style={sideSecondStyle()}>
                <View style={sideSecondInnerRight} />
              </View>
              <View style={sideFirstStyle} />
            </>
          )}
        </>
      ) : (
        <>
          {position === 'left' && (
            <>
              <View style={sideFirstStyle} />
              <View style={sideSecondStyle()}>
                <View style={sideSecondInnerLeft} />
              </View>
            </>
          )}
          {position === 'right' && (
            <>
              <View style={sideSecondStyle()}>
                <View style={sideSecondInnerRight} />
              </View>
              <View style={sideFirstStyle} />
            </>
          )}
        </>
      )}
    </View>
  );

  return (
    <View style={[wrapperStyle, style]}>
      {renderSide('left')}
      <View style={contentOuterStyle}>
        <View style={contentInnerStyle}>{children}</View>
      </View>
      {renderSide('right')}
    </View>
  );
};
