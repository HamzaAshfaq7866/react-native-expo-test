import { cn } from "@/utils/cn";
import { Text } from "@/utils/globalText";
import React from "react";
import { ActivityIndicator, TouchableOpacity } from "react-native";
import { CustomButtonProps } from "./types";

export const CustomButton = React.forwardRef<
  React.ComponentRef<typeof TouchableOpacity>,
  CustomButtonProps
>(
  (
    {
      title,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      containerClassName,
      textClassName,
      fullWidth = true,
      className,
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      primary: "bg-orange-600",
      secondary: "bg-gray-600",
      outline: "bg-transparent border-2 border-orange",
      ghost: "bg-transparent",
    };

    const textVariantStyles = {
      primary: "text-white",
      secondary: "text-white",
      outline: "text-orange",
      ghost: "text-orange",
    };

    const sizeStyles = {
      sm: "py-2 px-4",
      md: "py-3 px-6",
      lg: "py-4 px-8",
    };

    const textSizeStyles = {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
    };

    return (
      <TouchableOpacity
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "rounded-lg items-center justify-center flex-row",
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          (disabled || loading) && "opacity-50",
          containerClassName,
          className
        )}
        activeOpacity={0.8}
        {...props}
      >
        {loading ? (
          <ActivityIndicator
            color={
              variant === "primary" || variant === "secondary"
                ? "#ffffff"
                : "#e46400"
            }
            size="small"
          />
        ) : (
          <Text
            className={cn(
              "font-semibold",
              textVariantStyles[variant],
              textSizeStyles[size],
              textClassName
            )}
          >
            {title}
          </Text>
        )}
      </TouchableOpacity>
    );
  }
);

CustomButton.displayName = "CustomButton";
