# Unite App Theme System

This document explains how to use the centralized theme system in the Unite app.

## Overview

The theme system is located in `/constants/theme.ts` and provides a consistent design language across the entire application.

## Available Theme Constants

### Colors

#### Brand Colors

```typescript
import { BrandColors } from "@/constants/theme";

BrandColors.primary; // #007AFF - Main brand color
BrandColors.secondary; // #4CAF50 - Secondary/success color
BrandColors.danger; // #FF3B30 - Error/destructive actions
BrandColors.verified; // #4CAF50 - Verified badge color
```

#### Theme Colors (Light/Dark mode)

```typescript
import { Colors, getThemedColors } from "@/constants/theme";

// Access directly
Colors.light.text;
Colors.dark.background;

// Or use the helper function
const isDark = useColorScheme() === "dark";
const colors = getThemedColors(isDark);
```

Available color keys:

- `text` / `textSecondary` - Text colors
- `background` / `backgroundSecondary` / `backgroundTertiary` - Background colors
- `buttonPrimary` / `buttonSecondary` / `buttonDanger` - Button colors
- `cardBackground` / `cardBorder` - Card styling
- `inputBackground` / `inputBorder` / `inputPlaceholder` - Input styling
- `border` / `borderLight` - Border colors
- `icon` / `tabIconDefault` / `tabIconSelected` - Icon colors

### Spacing

```typescript
import { Spacing } from "@/constants/theme";

Spacing.xs; // 4
Spacing.sm; // 8
Spacing.md; // 12
Spacing.lg; // 16
Spacing.xl; // 20
Spacing.xxl; // 24
Spacing.xxxl; // 32
Spacing.huge; // 40
```

### Font Sizes

```typescript
import { FontSizes } from "@/constants/theme";

FontSizes.xs; // 10
FontSizes.sm; // 12
FontSizes.base; // 14
FontSizes.md; // 16
FontSizes.lg; // 18
FontSizes.xl; // 20
FontSizes.xxl; // 24
FontSizes.xxxl; // 28
FontSizes.huge; // 32
```

### Border Radius

```typescript
import { BorderRadius } from "@/constants/theme";

BorderRadius.sm; // 6
BorderRadius.md; // 8
BorderRadius.lg; // 10
BorderRadius.xl; // 12
BorderRadius.xxl; // 16
BorderRadius.round; // 20
BorderRadius.circle; // 999 - Perfect circles
```

### Shadows

```typescript
import { Shadows } from "@/constants/theme";

// Pre-defined shadow styles
Shadows.small; // Subtle shadow
Shadows.medium; // Default shadow
Shadows.large; // Prominent shadow

// Usage in StyleSheet
const styles = StyleSheet.create({
  card: {
    ...Shadows.medium,
  },
});
```

### Common Component Styles

```typescript
import { CommonStyles } from "@/constants/theme";

// Ready-to-use component styles
CommonStyles.button; // Standard button
CommonStyles.buttonSmall; // Small button variant
CommonStyles.card; // Card container
CommonStyles.input; // Input field
CommonStyles.header; // Page header
CommonStyles.container; // Main container
CommonStyles.contentPadding; // Content padding
CommonStyles.centered; // Centered content
```

## Usage Examples

### Basic Component Styling

```typescript
import {
  Spacing,
  FontSizes,
  BorderRadius,
  BrandColors,
} from "@/constants/theme";

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
  },
  title: {
    fontSize: FontSizes.xxl,
    marginBottom: Spacing.md,
  },
  button: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
});
```

### Using Common Styles

```typescript
import { CommonStyles, Shadows } from "@/constants/theme";

const styles = StyleSheet.create({
  card: {
    ...CommonStyles.card, // Includes border radius, overflow, margins, and shadows
  },
  button: {
    ...CommonStyles.button,
    backgroundColor: "#007AFF",
  },
});
```

### Themed Colors with Dark Mode

```typescript
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

function MyComponent() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const styles = StyleSheet.create({
    container: {
      backgroundColor: isDark
        ? Colors.dark.background
        : Colors.light.background,
    },
    text: {
      color: isDark ? Colors.dark.text : Colors.light.text,
    },
  });

  // Or use ThemedView and ThemedText components which handle this automatically
}
```

## Best Practices

1. **Always use theme constants** instead of hardcoded values

   ```typescript
   // ✅ Good
   padding: Spacing.lg;

   // ❌ Bad
   padding: 16;
   ```

2. **Use Common Styles** for standard components

   ```typescript
   // ✅ Good
   const styles = StyleSheet.create({
     button: {
       ...CommonStyles.button,
       backgroundColor: BrandColors.primary,
     },
   });

   // ❌ Bad - Reinventing the wheel
   const styles = StyleSheet.create({
     button: {
       paddingHorizontal: 20,
       paddingVertical: 12,
       borderRadius: 8,
       backgroundColor: "#007AFF",
     },
   });
   ```

3. **Use BrandColors for interactive elements**

   ```typescript
   // ✅ Good - Consistent brand colors
   backgroundColor: BrandColors.primary;
   backgroundColor: BrandColors.danger;

   // ❌ Bad - Random colors
   backgroundColor: "#0080FF";
   backgroundColor: "#FF0000";
   ```

4. **Leverage Shadows** for depth
   ```typescript
   // ✅ Good
   const styles = StyleSheet.create({
     card: {
       ...Shadows.medium,
     },
   });
   ```

## Adding New Theme Values

When you need to add new design tokens:

1. Open `/constants/theme.ts`
2. Add your value to the appropriate section
3. Export it if it's a new section
4. Document it here in this guide

Example:

```typescript
// In theme.ts
export const Opacity = {
  disabled: 0.5,
  secondary: 0.7,
  overlay: 0.8,
};
```

## Migration Guide

To migrate existing components to use the theme:

1. Import the needed constants:

   ```typescript
   import {
     Spacing,
     FontSizes,
     BrandColors,
     BorderRadius,
   } from "@/constants/theme";
   ```

2. Replace hardcoded values:
   - Replace all pixel values with `Spacing.*`
   - Replace all font sizes with `FontSizes.*`
   - Replace all color hex codes with `BrandColors.*` or `Colors.light/dark.*`
   - Replace all border radius values with `BorderRadius.*`

3. Use spread operator for common styles:
   ```typescript
   ...CommonStyles.button
   ...Shadows.medium
   ```

## Support

For questions or suggestions about the theme system, please discuss with the team or create an issue in the project repository.
