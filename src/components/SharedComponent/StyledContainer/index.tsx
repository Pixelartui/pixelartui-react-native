import React from 'react';
import { Pressable, type ViewStyle } from 'react-native';
import type { StyledContainerProps } from './types';

export const StyledContainer: React.FC<StyledContainerProps> = ({
  children,
  testID,
  onPress,
  fullwidth,
  style,
  ...props
}) => {
  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    width: fullwidth ? '100%' : undefined,
    alignSelf: fullwidth ? 'stretch' : 'flex-start',
  };

  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      style={[containerStyle, style]}
      {...props}
    >
      {children}
    </Pressable>
  );
};
