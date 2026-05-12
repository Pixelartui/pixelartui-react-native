import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Pressable,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import type { SelectProps } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { StyledPixelBox } from '../SharedComponent/StyledPixelBox';
import { StyledLabel } from '../SharedComponent/StyledLabel';
import { useTheme } from '../../Theme/ThemeContext';
import { adjust, getContrastColor } from '../../Theme/helper';

const SelectIcon: React.FC<{
  open: boolean;
  backgroundColor?: string;
  disabled?: boolean;
}> = ({ open, backgroundColor, disabled }) => {
  const theme = useTheme();

  const pixelColor = disabled
    ? theme.general.color.disabled
    : backgroundColor
    ? getContrastColor(
        backgroundColor,
        theme.general.color.light,
        theme.general.color.dark
      )
    : theme.general.color.dark;

  const pixel: ViewStyle = {
    width: 3,
    height: 3,
    backgroundColor: pixelColor,
  };

  const row: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const container: ViewStyle = {
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: open ? '180deg' : '0deg' }],
  };

  return (
    <View style={container}>
      <View style={row}>
        <View style={pixel} />
        <View style={pixel} />
        <View style={pixel} />
      </View>
      <View style={row}>
        <View style={pixel} />
        <View style={pixel} />
      </View>
      <View style={row}>
        <View style={pixel} />
      </View>
    </View>
  );
};

export const Select: React.FC<SelectProps> = ({
  backgroundColor,
  options,
  display,
  selectName,
  selectLabel,
  noLabel,
  type,
  disabled,
  error,
  width,
  height,
  fullwidth,
  selectStyle = 'dark',
  onChange,
}) => {
  const theme = useTheme();
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectDisplay, setSelectDisplay] = useState(display);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const toggleDropDown = useCallback(() => {
    if (disabled) return;
    setOpenDropdown((prev) => !prev);
  }, [disabled]);

  const onOptionPress = useCallback(
    (value: string, label: string) => {
      setSelectedOption(value);
      setSelectDisplay(label);
      setOpenDropdown(false);
      onChange?.(value);
    },
    [onChange]
  );

  const getBackgroundColor = () => {
    if (disabled) return theme.general.color.disabled;
    if (backgroundColor) return backgroundColor;
    return theme.general.color.white;
  };

  const getFontColor = () => {
    if (disabled) return theme.general.color.fontDisabled;
    const bgColor = backgroundColor ?? theme.general.color.white;
    return getContrastColor(
      bgColor,
      theme.textInput.color.main?.normal?.font.bright ??
        theme.general.color.fontLight,
      theme.textInput.color.main?.normal?.font.dark ?? theme.general.color.font
    );
  };

  const containerStyle: ViewStyle = {
    flexDirection: type === 'main' ? 'column' : 'row',
  };

  const displayInnerStyle: ViewStyle = {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    backgroundColor: getBackgroundColor(),
  };

  const displayTextStyle: TextStyle = {
    color: getFontColor(),
    fontSize: theme.select.size.free.fontSize,
  };

  const optionStyle = (value: string): ViewStyle => ({
    padding: 5,
    backgroundColor:
      selectedOption === value
        ? backgroundColor
          ? adjust(backgroundColor, 40)
          : theme.select.color.main?.normal?.secondary ??
            theme.general.color.secondary
        : backgroundColor ?? theme.general.color.white,
  });

  const optionTextStyle: TextStyle = {
    color: getFontColor(),
    fontSize: theme.select.size.free.fontSize,
  };

  return (
    <StyledContainer
      testID="qa-select"
      fullwidth={fullwidth}
      style={containerStyle}
    >
      {!noLabel && (
        <StyledLabel
          name={selectName}
          text={selectLabel}
          labelStyle={selectStyle}
        />
      )}
      <View>
        <Pressable onPress={toggleDropDown}>
          <StyledPixelBox
            pixelStyle={selectStyle}
            backgroundColor={backgroundColor}
            disabled={disabled}
            error={error}
            width={width ?? theme.select.size.free.width}
            height={height ?? theme.select.size.free.height}
            fullwidth={fullwidth}
          >
            <View style={displayInnerStyle}>
              <Text style={displayTextStyle}>{selectDisplay}</Text>
              <SelectIcon
                open={openDropdown}
                backgroundColor={backgroundColor}
                disabled={disabled}
              />
            </View>
          </StyledPixelBox>
        </Pressable>

        {openDropdown ? (
          <StyledPixelBox
            pixelStyle={selectStyle}
            backgroundColor={backgroundColor}
            disabled={disabled}
            width={width ?? theme.select.size.free.width}
            fullwidth={fullwidth}
          >
            <View style={{ width: '100%' }}>
              {options.map((option) => (
                <Pressable
                  key={option.value}
                  onPress={() =>
                    onOptionPress(
                      option.value,
                      typeof option.label === 'string'
                        ? option.label
                        : option.value
                    )
                  }
                  style={optionStyle(option.value)}
                >
                  {typeof option.label === 'string' ? (
                    <Text style={optionTextStyle}>{option.label}</Text>
                  ) : (
                    option.label
                  )}
                </Pressable>
              ))}
            </View>
          </StyledPixelBox>
        ) : null}
      </View>
    </StyledContainer>
  );
};
