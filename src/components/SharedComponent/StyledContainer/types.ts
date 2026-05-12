import type { GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';

export interface StyledContainerProps {
  children: React.ReactNode;
  testID?: string;
  fullwidth?: boolean;
  style?: StyleProp<ViewStyle>;
  onPress?: (event: GestureResponderEvent) => void;
}
