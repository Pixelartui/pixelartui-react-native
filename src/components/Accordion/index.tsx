import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Pressable,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import type { AccordionProps } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { useTheme } from '../../Theme/ThemeContext';

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultOpenIndexes = [],
  backgroundColor,
  onChange,
}) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>(defaultOpenIndexes);
  const theme = useTheme();

  const toggleItem = useCallback(
    (index: number) => {
      const item = items[index];
      if (!item || item.disabled) return;

      let newOpenIndexes: number[];
      if (openIndexes.includes(index)) {
        newOpenIndexes = openIndexes.filter((i) => i !== index);
      } else if (allowMultiple) {
        newOpenIndexes = [...openIndexes, index];
      } else {
        newOpenIndexes = [index];
      }

      setOpenIndexes(newOpenIndexes);
      onChange?.(newOpenIndexes);
    },
    [items, openIndexes, allowMultiple, onChange]
  );

  const containerStyle: ViewStyle = {
    borderWidth: 2,
    borderColor: theme.general.color.dark,
    overflow: 'hidden',
  };

  const itemStyle = (index: number): ViewStyle => ({
    ...(index < items.length - 1
      ? { borderBottomWidth: 2, borderBottomColor: theme.general.color.dark }
      : {}),
  });

  const headerStyle = (_isOpen: boolean, isDisabled?: boolean): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    paddingHorizontal: 16,
    backgroundColor: backgroundColor ?? theme.general.color.white,
    opacity: isDisabled ? 0.5 : 1,
  });

  const headerTextStyle = (isDisabled?: boolean): TextStyle => ({
    fontSize: 16,
    fontWeight: 'bold',
    color: isDisabled
      ? theme.general.color.fontDisabled
      : theme.general.color.font,
    flex: 1,
  });

  const iconStyle = (isOpen: boolean): TextStyle => ({
    fontSize: 14,
    transform: [{ rotate: isOpen ? '180deg' : '0deg' }],
  });

  const panelStyle: ViewStyle = {
    padding: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: theme.general.color.disabled,
  };

  return (
    <StyledContainer testID="qa-accordion">
      <View style={containerStyle}>
        {items.map((item, index) => {
          const isOpen = openIndexes.includes(index);
          return (
            <View key={index} style={itemStyle(index)}>
              <Pressable
                onPress={() => toggleItem(index)}
                style={headerStyle(isOpen, item.disabled)}
                accessibilityRole="button"
                accessibilityState={{
                  expanded: isOpen,
                  disabled: item.disabled,
                }}
              >
                <Text style={headerTextStyle(item.disabled)}>{item.title}</Text>
                <Text style={iconStyle(isOpen)}>{'▼'}</Text>
              </Pressable>
              {isOpen ? (
                <View style={panelStyle} accessibilityRole="summary">
                  {typeof item.content === 'string' ? (
                    <Text style={{ color: theme.general.color.font }}>
                      {item.content}
                    </Text>
                  ) : (
                    item.content
                  )}
                </View>
              ) : null}
            </View>
          );
        })}
      </View>
    </StyledContainer>
  );
};
