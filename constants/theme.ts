/**
 * Unite App Theme System
 * Centralized theme configuration for consistent styling across the app
 */

import { Platform } from "react-native";

// Brand Colors
export const BrandColors = {
  primary: "#007AFF",
  primaryDark: "#0055CC",
  secondary: "#4CAF50",
  secondaryDark: "#388E3C",
  danger: "#FF3B30",
  dangerDark: "#CC2F26",
  warning: "#FF9500",
  success: "#4CAF50",
  verified: "#4CAF50",
};

// Color Palette
const tintColorLight = "#007AFF";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    // Base colors
    text: "#11181C",
    textSecondary: "#687076",
    background: "#fff",
    backgroundSecondary: "#f5f5f5",
    backgroundTertiary: "#f0f0f0",

    // UI elements
    tint: tintColorLight,
    border: "#e0e0e0",
    borderLight: "#f0f0f0",
    shadow: "#000",

    // Icons
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,

    // Interactive elements
    buttonPrimary: BrandColors.primary,
    buttonPrimaryText: "#fff",
    buttonSecondary: BrandColors.secondary,
    buttonSecondaryText: "#fff",
    buttonDanger: BrandColors.danger,
    buttonDangerText: "#fff",

    // Cards
    cardBackground: "#fff",
    cardBorder: "#e0e0e0",

    // Input
    inputBackground: "#f5f5f5",
    inputBorder: "#e0e0e0",
    inputPlaceholder: "#666",

    // Status
    verified: BrandColors.verified,
    participating: BrandColors.secondary,
  },
  dark: {
    // Base colors
    text: "#ECEDEE",
    textSecondary: "#9BA1A6",
    background: "#151718",
    backgroundSecondary: "#1F2023",
    backgroundTertiary: "#2c2c2c",

    // UI elements
    tint: tintColorDark,
    border: "#2c2c2c",
    borderLight: "#1F2023",
    shadow: "#000",

    // Icons
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,

    // Interactive elements
    buttonPrimary: BrandColors.primary,
    buttonPrimaryText: "#fff",
    buttonSecondary: BrandColors.secondary,
    buttonSecondaryText: "#fff",
    buttonDanger: BrandColors.danger,
    buttonDangerText: "#fff",

    // Cards
    cardBackground: "#1F2023",
    cardBorder: "#2c2c2c",

    // Input
    inputBackground: "#2c2c2c",
    inputBorder: "#3c3c3c",
    inputPlaceholder: "#888",

    // Status
    verified: BrandColors.verified,
    participating: BrandColors.secondary,
  },
};

// Typography
export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// Font Sizes
export const FontSizes = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  huge: 32,
};

// Spacing
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
};

// Border Radius
export const BorderRadius = {
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  xxl: 16,
  round: 20,
  circle: 999,
};

// Shadow Styles
export const Shadows = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  large: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
};

// Common Component Styles
export const CommonStyles = {
  // Buttons
  button: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  },
  buttonSmall: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },

  // Cards
  card: {
    borderRadius: BorderRadius.xl,
    overflow: "hidden" as const,
    marginBottom: Spacing.lg,
    ...Shadows.medium,
  },

  // Input
  input: {
    height: 44,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    fontSize: FontSizes.md,
  },

  // Header
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 60,
    paddingBottom: Spacing.lg,
  },

  // Container
  container: {
    flex: 1,
  },

  // Content padding
  contentPadding: {
    padding: Spacing.lg,
  },

  // Centered content
  centered: {
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
};

// Helper function to get themed colors
export const getThemedColors = (isDark: boolean) => {
  return isDark ? Colors.dark : Colors.light;
};
