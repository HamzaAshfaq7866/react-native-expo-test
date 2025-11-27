import { cn } from "@/utils/cn";
import { Text, TextInput } from "@/utils/globalText";
import React from "react";
import { View } from "react-native";
import { CustomInputProps } from "./types";

export const CustomInput = React.forwardRef<
  React.ComponentRef<typeof TextInput>,
  CustomInputProps
>(
  (
    {
      label,
      error,
      containerClassName,
      labelClassName,
      inputClassName,
      errorClassName,
      rightIcon,
      leftIcon,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <View className={cn("w-full", containerClassName)}>
        {label && (
          <Text
            className={cn(
              "text-white/80 text-base font-medium mb-3",
              labelClassName
            )}
          >
            {label}
          </Text>
        )}
        <View className="relative">
          {leftIcon && (
            <View className="absolute left-3 top-0 bottom-0 justify-center z-10">
              {leftIcon}
            </View>
          )}

          <TextInput
            ref={ref}
            className={cn(
              "w-full bg-gray-900 rounded-lg text-white text-lg",
              "border-2 font-medium",
              error ? "border-red-500" : "border-transparent",
              leftIcon && "pl-10",
              rightIcon && "pr-10",
              inputClassName,
              className
            )}
            placeholderTextColor="#626264"
            style={{
              paddingTop: 0,
              paddingBottom: 0,
              paddingLeft: 14,
              paddingRight: 14,
              height: 50,
              lineHeight: 19,
              includeFontPadding: false,
              textAlignVertical: "center",
            }}
            {...props}
          />
          {rightIcon && (
            <View className="absolute right-3 top-0 bottom-0 justify-center z-10">
              {rightIcon}
            </View>
          )}
        </View>
        {error && (
          <Text
            className={cn(
              "text-red-500 text-sm mt-1.5 font-medium",
              errorClassName
            )}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

CustomInput.displayName = "CustomInput";
