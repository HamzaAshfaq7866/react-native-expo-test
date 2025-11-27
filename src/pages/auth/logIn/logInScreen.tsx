import { CustomButton } from "@/components/ui/customButton/customButton";
import { CustomInput } from "@/components/ui/customInput/customInput";
import { useToast } from "@/contexts/ToastContext/ToastContext";
import { Text } from "@/utils/globalText";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React, { useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { LoginFormData, loginValidationSchema } from "./validationSchema";

export const LogInScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const { showToast } = useToast();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const validateForm = (): boolean => {
    try {
      const formData: LoginFormData = { email, password };
      loginValidationSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error: any) {
      const newErrors: { email?: string; password?: string } = {};
      if (error.issues) {
        error.issues.forEach((issue: any) => {
          const field = issue.path[0];
          if (field === "email") {
            newErrors.email = issue.message;
          } else if (field === "password") {
            newErrors.password = issue.message;
          }
        });
      }
      setErrors(newErrors);
      return false;
    }
  };

  const handleSignIn = () => {
    if (validateForm()) {
      showToast(
        "Welcome back! You have successfully logged in.",
        "success",
        "Login Successful"
      );
      // Here you would typically handle the actual login logic
      console.log("Login successful", { email, password, rememberMe });
    } else {
      showToast(
        "Please check your input fields and try again.",
        "error",
        "Validation Error"
      );
    }
  };

  const handleSignUp = () => {
    // Handle navigation to sign up screen
    console.log("Sign up pressed");
  };

  const handleForgetPassword = () => {
    showToast(
      "Password reset link will be sent to your email.",
      "info",
      "Password Reset"
    );
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-black"
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
    >
      <View className="flex-1 px-6 py-8">
        {/* Logo */}
        <View className="items-center mt-8 mb-20">
          <Image
            source={require("@/assets/images/logo.png")}
            style={{ width: 300, height: 100 }}
            contentFit="contain"
          />
        </View>

        {/* Welcome Message */}
        <View className="mb-8">
          <Text className="text-white text-3xl font-bold mb-2">
            Welcome Back
          </Text>

          <Text className="text-gray-300 text-lg">Login into your account</Text>
        </View>

        <View className="flex gap-5">
          {/* Input Fields */}
          <View className="flex gap-5">
            <CustomInput
              label="Email or Number"
              placeholder="Enter your email or number"
              value={email}
              onChangeText={handleEmailChange}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
            />

            <CustomInput
              label="Password"
              placeholder="Set password"
              value={password}
              onChangeText={handlePasswordChange}
              secureTextEntry={!showPassword}
              error={errors.password}
              rightIcon={
                <TouchableOpacity
                  onPress={togglePasswordVisibility}
                  className="mr-0.5"
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={22}
                    color="#626264"
                  />
                </TouchableOpacity>
              }
            />
          </View>

          {/* Remember Me and Forget Password */}
          <View className="flex-row items-center justify-between mt-1">
            <TouchableOpacity
              onPress={() => setRememberMe(!rememberMe)}
              className="flex-row items-center"
            >
              <View
                className={`w-5 h-5 rounded border-2 items-center justify-center mr-2 ${
                  rememberMe
                    ? "bg-orange-600 border-orange-600"
                    : "border-gray-400 bg-transparent"
                }`}
              >
                {rememberMe && (
                  <Ionicons name="checkmark" size={14} color="#ffffff" />
                )}
              </View>
              <Text className="text-white text-base">Remember Me</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleForgetPassword}>
              <Text className="text-orange-600 text-base font-medium">
                Forget Password
              </Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <CustomButton
            title="Sign in"
            onPress={handleSignIn}
            variant="primary"
            size="md"
            containerClassName="rounded-full mt-2"
            textClassName="text-lg font-medium text-black"
          />

          {/* Sign Up Link */}
          <View className="flex-row gap-2 items-center justify-center">
            <Text className="text-white/80 text-base">
              Don't have an account ?
            </Text>

            <TouchableOpacity onPress={handleSignUp}>
              <Text className="text-orange-600 text-base font-medium">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
