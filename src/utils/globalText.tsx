import React from "react";
import { Text as RNText, TextInput as RNTextInput, TextProps, TextInputProps } from "react-native";

// Set Inter as default font family globally
const defaultFontFamily = "InterRegular";

// Helper to get font family based on fontWeight from style
const getFontFamily = (style: any): string => {
  if (!style) return defaultFontFamily;

  const styleArray = Array.isArray(style) ? style : [style];

  // Check for fontWeight in style (NativeWind converts font-medium, font-bold, etc. to fontWeight)
  for (const s of styleArray) {
    if (s && typeof s === "object" && s !== null) {
      const fontWeight = s.fontWeight;
      if (fontWeight === "700" || fontWeight === "bold" || fontWeight === 700) {
        return "InterBold";
      } else if (
        fontWeight === "600" ||
        fontWeight === "semibold" ||
        fontWeight === 600
      ) {
        return "InterSemi";
      } else if (
        fontWeight === "500" ||
        fontWeight === "medium" ||
        fontWeight === 500
      ) {
        return "InterMedium";
      }
    }
  }
  return defaultFontFamily;
};

// Helper to merge fontFamily into style
const mergeFontFamily = (style: any, fontFamily: string): any => {
  if (!style) {
    return { fontFamily };
  }

  const styleArray = Array.isArray(style) ? style : [style];
  
  // Check if fontFamily already exists
  const hasFontFamily = styleArray.some(
    (s: any) => s && typeof s === "object" && s !== null && s.fontFamily
  );

  if (hasFontFamily) {
    return styleArray;
  }

  return [{ fontFamily }, ...styleArray];
};

// Create Text wrapper component that automatically applies Inter font
export const Text = React.forwardRef<RNText, TextProps>((props, ref) => {
  const fontFamily = getFontFamily(props.style);
  const mergedStyle = mergeFontFamily(props.style, fontFamily);
  return <RNText {...props} ref={ref} style={mergedStyle} />;
});

Text.displayName = "Text";

// Create TextInput wrapper component that automatically applies Inter font
export const TextInput = React.forwardRef<RNTextInput, TextInputProps>((props, ref) => {
  const fontFamily = getFontFamily(props.style);
  const mergedStyle = mergeFontFamily(props.style, fontFamily);
  return <RNTextInput {...props} ref={ref} style={mergedStyle} />;
});

TextInput.displayName = "TextInput";
