import { TouchableOpacityProps } from "react-native";

export interface CustomButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  containerClassName?: string;
  textClassName?: string;
  fullWidth?: boolean;
  className?: string;
}

