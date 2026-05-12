import React from 'react';
import { View, Text, type ViewStyle, type TextStyle } from 'react-native';
import type { CardProps } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { useTheme } from '../../Theme/ThemeContext';

export const Card: React.FC<CardProps> = ({
  title,
  children,
  footer,
  backgroundColor,
}) => {
  const theme = useTheme();

  const containerStyle: ViewStyle = {
    flexDirection: 'column',
    borderWidth: 2,
    borderColor: theme.general.color.dark,
    backgroundColor: backgroundColor ?? theme.general.color.white,
    overflow: 'hidden',
  };

  const headerStyle: ViewStyle = {
    padding: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: theme.general.color.dark,
  };

  const headerTextStyle: TextStyle = {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.general.color.font,
  };

  const bodyStyle: ViewStyle = {
    padding: 16,
    flex: 1,
  };

  const footerStyle: ViewStyle = {
    padding: 12,
    paddingHorizontal: 16,
    borderTopWidth: 2,
    borderTopColor: theme.general.color.dark,
  };

  return (
    <StyledContainer testID="qa-card">
      <View style={containerStyle}>
        {title ? (
          <View style={headerStyle}>
            <Text style={headerTextStyle}>{title}</Text>
          </View>
        ) : null}
        <View style={bodyStyle}>{children}</View>
        {footer ? <View style={footerStyle}>{footer}</View> : null}
      </View>
    </StyledContainer>
  );
};
