import { createContext, useContext } from "react";
import Toast from "react-native-toast-message";

interface ToastContextType {
  showToast: (
    message: string,
    type?: "success" | "error" | "info",
    title?: string,
    duration?: number
  ) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
};

export { ToastContext };

