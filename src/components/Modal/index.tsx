import React, { useCallback } from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  type ViewStyle,
  type TextStyle,
  type GestureResponderEvent,
} from 'react-native';
import type { ModalProps } from './types';
import { StyledPixelBox } from '../SharedComponent/StyledPixelBox';
import { Button } from '../Button';
import { useTheme } from '../../Theme/ThemeContext';
import { adjust, getContrastColor } from '../../Theme/helper';

export const Modal: React.FC<ModalProps> = ({
  backgroundColor,
  open,
  children,
  header,
  actionButtons,
  customHeader,
  customAction,
  disabled = false,
  name,
  modalStyle = 'dark',
  width,
  height,
  onPressButtonLeft,
  onPressButtonRight,
  handleClose,
}) => {
  const theme = useTheme();

  const handleModalClose = useCallback(
    (e: GestureResponderEvent) => {
      handleClose?.(e);
    },
    [handleClose]
  );

  const handleLeftButtonPress = useCallback(
    (e: GestureResponderEvent) => {
      handleClose?.(e);
      onPressButtonLeft?.(e);
    },
    [handleClose, onPressButtonLeft]
  );

  const handleRightButtonPress = useCallback(
    (e: GestureResponderEvent) => {
      handleClose?.(e);
      onPressButtonRight?.(e);
    },
    [handleClose, onPressButtonRight]
  );

  const bgColor = backgroundColor ?? theme.general.color.primary;
  const contentTextColor = getContrastColor(
    bgColor,
    theme.general.color.fontLight,
    theme.general.color.font
  );

  const getButtonStyle = (): 'dark' | 'light' => {
    if (!backgroundColor) return 'dark';
    return getContrastColor(backgroundColor, 'white', 'black') === 'black'
      ? 'dark'
      : 'light';
  };

  const backdropStyle: ViewStyle = {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: modalStyle === 'dark' ? '#1c29246e' : '#1c2924f2',
  };

  const contentStyle: ViewStyle = {
    width: '100%',
    height: '100%',
    backgroundColor: bgColor,
  };

  const headerStyle: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: 10,
    paddingRight: 50,
  };

  const headerTextStyle: TextStyle = {
    fontSize: 24,
    color: contentTextColor,
  };

  const closeButtonStyle: ViewStyle = {
    position: 'absolute',
    right: 10,
    top: 8,
    zIndex: 1,
  };

  const bodyStyle: ViewStyle = {
    flex: 1,
    padding: 10,
  };

  const actionsStyle: ViewStyle = {
    flexDirection: 'row',
    padding: 10,
    gap: 10,
    justifyContent: 'flex-end',
  };

  return (
    <RNModal
      visible={open}
      transparent
      animationType="fade"
      testID={`qa-modal-${name}`}
    >
      <View style={backdropStyle}>
        <StyledPixelBox
          pixelStyle={modalStyle}
          backgroundColor={backgroundColor}
          width={width ?? 400}
          height={height ?? 400}
        >
          <View style={contentStyle}>
            <View style={closeButtonStyle}>
              <Button
                text="X"
                buttonSize="small"
                buttonType="main"
                onPress={handleModalClose}
                backgroundColor={backgroundColor}
                round
                width={30}
                height={30}
                buttonStyle={getButtonStyle()}
              />
            </View>
            {customHeader ? (
              customHeader
            ) : header ? (
              <View style={headerStyle}>
                <Text style={headerTextStyle}>{header}</Text>
              </View>
            ) : null}
            <View style={bodyStyle}>{children}</View>
            <View style={actionsStyle}>
              {customAction ? (
                customAction
              ) : actionButtons ? (
                <>
                  <Button
                    text={actionButtons.left}
                    buttonSize="medium"
                    buttonType="main"
                    onPress={handleLeftButtonPress}
                    backgroundColor={
                      backgroundColor ?? theme.general.color.primary
                    }
                    buttonStyle={getButtonStyle()}
                  />
                  <Button
                    text={actionButtons.right}
                    buttonSize="medium"
                    buttonType="main"
                    onPress={handleRightButtonPress}
                    disabled={disabled}
                    backgroundColor={
                      backgroundColor
                        ? adjust(backgroundColor, 40)
                        : theme.general.color.secondary
                    }
                    buttonStyle={getButtonStyle()}
                  />
                </>
              ) : null}
            </View>
          </View>
        </StyledPixelBox>
      </View>
    </RNModal>
  );
};
