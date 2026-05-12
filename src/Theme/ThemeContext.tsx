import React, { createContext, useContext } from 'react';
import { type PixelArtTheme, theme as defaultTheme } from './index';

const ThemeContext = createContext<PixelArtTheme>(defaultTheme);

export const useTheme = (): PixelArtTheme => useContext(ThemeContext);

export interface ThemeProviderProps {
  theme?: PixelArtTheme;
  children: React.ReactNode;
}

export const PixelArtThemeProvider: React.FC<ThemeProviderProps> = ({
  theme = defaultTheme,
  children,
}) => {
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};
