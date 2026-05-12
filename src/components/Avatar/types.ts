import type { StyledPixelBoxStyle } from '../SharedComponent/StyledPixelBox/types';
import type { ImageSourcePropType } from 'react-native';

export type AvatarSize = 'small' | 'medium' | 'large';
export type AvatarStyle = StyledPixelBoxStyle;

export interface AvatarProps {
  source?: ImageSourcePropType;
  alt?: string;
  initials?: string;
  size?: AvatarSize;
  avatarStyle?: AvatarStyle;
  backgroundColor?: string;
}
