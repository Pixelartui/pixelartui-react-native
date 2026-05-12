import React, { useState, useCallback } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import type { RadioProps } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { StyledPixelBox } from '../SharedComponent/StyledPixelBox';
import { StyledLabel } from '../SharedComponent/StyledLabel';
import { useTheme } from '../../Theme/ThemeContext';

export const Radio: React.FC<RadioProps> = ({
  name,
  label,
  value,
  type,
  defaultChecked = false,
  checked,
  noLabel,
  backgroundColor,
  radioStyle = 'dark',
  disabled = false,
  onChange,
}) => {
  const [isChecked, setIsChecked] = useState(defaultChecked);
  const theme = useTheme();

  const isControlled = checked !== undefined;
  const checkedValue = isControlled ? checked : isChecked;

  const handleToggle = useCallback(() => {
    if (disabled) return;
    if (!isControlled) {
      setIsChecked(true);
    }
    onChange?.(value);
  }, [disabled, isControlled, onChange, value]);

  const containerStyle: ViewStyle = {
    flexDirection: type === 'main' ? 'column' : 'row',
    alignItems: type === 'inline' ? 'center' : 'flex-start',
    gap: type === 'inline' ? 8 : 4,
  };

  const wrapperStyle: ViewStyle = {
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.5 : 1,
  };

  const dotStyle: ViewStyle = {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: backgroundColor
      ? theme.general.color.white
      : theme.general.color.primary,
    opacity: checkedValue ? 1 : 0,
  };

  return (
    <StyledContainer testID="qa-radio" style={containerStyle}>
      {!noLabel && (
        <StyledLabel name={name} text={label} labelStyle={radioStyle} />
      )}
      <Pressable
        onPress={handleToggle}
        style={wrapperStyle}
        accessibilityRole="radio"
        accessibilityState={{ checked: checkedValue, disabled }}
      >
        <StyledPixelBox
          pixelStyle={radioStyle}
          width={24}
          height={24}
          backgroundColor={
            disabled ? theme.general.color.disabled : theme.general.color.white
          }
        >
          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View style={dotStyle} />
          </View>
        </StyledPixelBox>
      </Pressable>
    </StyledContainer>
  );
};
