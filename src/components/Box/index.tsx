import React from 'react';
import type { BoxProps } from './types';
import { StyledContainer } from '../SharedComponent/StyledContainer';
import { StyledPixelBox } from '../SharedComponent/StyledPixelBox';

export const Box: React.FC<BoxProps> = ({
  backgroundColor,
  children,
  boxStyle = 'dark',
  width,
  height,
  fullwidth,
}) => {
  return (
    <StyledContainer testID="qa-box" fullwidth={fullwidth}>
      <StyledPixelBox
        backgroundColor={backgroundColor}
        pixelStyle={boxStyle}
        width={width}
        height={height}
        fullwidth={fullwidth}
      >
        {children}
      </StyledPixelBox>
    </StyledContainer>
  );
};
