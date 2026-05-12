import React, { useState, useCallback } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import type { CheckboxProps } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { StyledPixelBox } from '../SharedComponent/StyledPixelBox';
import { StyledLabel } from '../SharedComponent/StyledLabel';
import { useTheme } from '../../Theme/ThemeContext';

export const Checkbox: React.FC<CheckboxProps> = ({
  name,
  label,
  type,
  defaultChecked = false,
  noLabel,
  backgroundColor,
  checkboxStyle = 'dark',
  disabled = false,
  onChange,
}) => {
  const [isChecked, setIsChecked] = useState(defaultChecked);
  const theme = useTheme();

  const handleToggle = useCallback(() => {
    if (disabled) return;
    const next = !isChecked;
    setIsChecked(next);
    onChange?.(next);
  }, [disabled, isChecked, onChange]);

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

  const checkmarkStyle: ViewStyle = {
    width: 12,
    height: 8,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderLeftColor: backgroundColor ?? theme.general.color.primary,
    borderBottomColor: backgroundColor ?? theme.general.color.primary,
    transform: [{ rotate: '-45deg' }, { translateY: -2 }],
    opacity: isChecked ? 1 : 0,
  };

  return (
    <StyledContainer testID="qa-checkbox" style={containerStyle}>
      {!noLabel && (
        <StyledLabel name={name} text={label} labelStyle={checkboxStyle} />
      )}
      <Pressable
        onPress={handleToggle}
        style={wrapperStyle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isChecked, disabled }}
      >
        <StyledPixelBox
          pixelStyle={checkboxStyle}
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
            <View style={checkmarkStyle} />
          </View>
        </StyledPixelBox>
      </Pressable>
    </StyledContainer>
  );
};
