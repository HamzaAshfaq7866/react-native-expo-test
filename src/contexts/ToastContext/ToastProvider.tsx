import React from "react";
import Toast from "react-native-toast-message";
import { ToastContext } from "./ToastContext";

interface ToastProviderProps {
  children: React.ReactNode;
  topOffset?: number;
  visibilityTime?: number;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  topOffset = 60,
  visibilityTime = 3000,
}) => {
  const showToast = (
    message: string,
    type: "success" | "error" | "info" = "info",
    title?: string,
    duration?: number
  ) => {
    Toast.show({
      type,
      text1:
        title ||
        (type === "success" ? "Success" : type === "error" ? "Error" : "Info"),
      text2: message,
      position: "top",
      visibilityTime: duration || visibilityTime,
    });
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Toast topOffset={topOffset} />
    </ToastContext.Provider>
  );
};
