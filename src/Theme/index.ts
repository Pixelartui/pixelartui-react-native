import { adjust } from './helper';

const mainPrimaryColor = '#04A1E1';
const mainSecondaryColor = adjust(mainPrimaryColor, 40);
const mainTertiaryColor = adjust(mainPrimaryColor, -30);
const mainFontColor = '#1C2924';
const mainFontColorLight = '#ffffff';
const mainBorderColor = '#1C2924';
const outlinePrimaryColor = 'transparent';
const disableColor = '#ECDDF7';

export interface FontColor {
  bright: string;
  dark: string;
}

export interface ColorState {
  primary: string;
  secondary: string;
  tertiary: string;
  font: FontColor;
  border: string;
}

export interface ButtonColorVariant {
  normal?: ColorState;
  hover?: ColorState;
}

export interface SizeConfig {
  width: number;
  height: number;
  fontSize: number;
}

export interface PixelArtTheme {
  general: {
    color: {
      primary: string;
      secondary: string;
      tertiary: string;
      font: string;
      fontLight: string;
      fontDisabled: string;
      dark: string;
      light: string;
      disabled: string;
      white: string;
      black: string;
      success: string;
      error: string;
      warning: string;
      info: string;
    };
  };
  button: {
    color: {
      main: ButtonColorVariant;
      outline: ButtonColorVariant;
    };
    size: {
      small: SizeConfig;
      medium: SizeConfig;
      large: SizeConfig;
    };
  };
  textInput: {
    color: {
      main: {
        normal?: ColorState;
      };
    };
    size: {
      free: SizeConfig;
    };
  };
  select: {
    color: {
      main: {
        normal?: ColorState;
        hover?: ColorState;
      };
    };
    size: {
      free: SizeConfig;
    };
  };
  switch: {
    size: {
      free: { width: number };
    };
  };
  textArea: {
    size: {
      free: SizeConfig;
    };
  };
}

export const theme: PixelArtTheme = {
  general: {
    color: {
      primary: mainPrimaryColor,
      secondary: mainSecondaryColor,
      tertiary: mainTertiaryColor,
      font: mainFontColor,
      fontLight: mainFontColorLight,
      fontDisabled: '#d7d0d0',
      dark: '#1C2924',
      light: '#F6F9FC',
      disabled: disableColor,
      white: '#ffffff',
      black: '#000000',
      success: '#10B981',
      error: '#EF4444',
      warning: '#F59E0B',
      info: '#3B82F6',
    },
  },
  button: {
    color: {
      main: {
        normal: {
          primary: mainPrimaryColor,
          secondary: mainSecondaryColor,
          tertiary: mainTertiaryColor,
          font: { bright: mainFontColorLight, dark: mainFontColor },
          border: mainBorderColor,
        },
        hover: {
          primary: adjust(mainPrimaryColor, 5),
          secondary: mainSecondaryColor,
          tertiary: mainTertiaryColor,
          font: { bright: mainFontColorLight, dark: mainFontColor },
          border: mainBorderColor,
        },
      },
      outline: {
        normal: {
          primary: outlinePrimaryColor,
          secondary: mainSecondaryColor,
          tertiary: mainTertiaryColor,
          font: { bright: mainFontColorLight, dark: mainFontColor },
          border: mainBorderColor,
        },
        hover: {
          primary: '#96969669',
          secondary: mainSecondaryColor,
          tertiary: mainTertiaryColor,
          font: { bright: mainFontColorLight, dark: mainFontColor },
          border: mainBorderColor,
        },
      },
    },
    size: {
      small: { width: 60, height: 30, fontSize: 20 },
      medium: { width: 100, height: 35, fontSize: 24 },
      large: { width: 150, height: 40, fontSize: 28 },
    },
  },
  textInput: {
    color: {
      main: {
        normal: {
          primary: mainPrimaryColor,
          secondary: mainSecondaryColor,
          tertiary: mainTertiaryColor,
          font: { bright: mainFontColorLight, dark: mainFontColor },
          border: mainBorderColor,
        },
      },
    },
    size: {
      free: { width: 200, height: 45, fontSize: 20 },
    },
  },
  select: {
    color: {
      main: {
        normal: {
          primary: mainPrimaryColor,
          secondary: mainSecondaryColor,
          tertiary: mainTertiaryColor,
          font: { bright: mainFontColorLight, dark: mainFontColor },
          border: mainBorderColor,
        },
        hover: {
          primary: mainPrimaryColor,
          secondary: mainSecondaryColor,
          tertiary: mainTertiaryColor,
          font: { bright: mainFontColorLight, dark: mainFontColor },
          border: mainBorderColor,
        },
      },
    },
    size: {
      free: { width: 180, height: 50, fontSize: 20 },
    },
  },
  switch: {
    size: {
      free: { width: 55 },
    },
  },
  textArea: {
    size: {
      free: { width: 500, height: 500, fontSize: 16 },
    },
  },
};
