import { RootStackParamList } from "@/app/types";
import { ToastProvider } from "@/contexts/ToastContext/ToastProvider";
import { LogInScreen } from "@/pages/auth/logIn/logInScreen";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "./utils/globalText";
import "./app.css";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded] = useFonts({
    InterRegular: Inter_400Regular,
    InterMedium: Inter_500Medium,
    InterSemi: Inter_600SemiBold,
    InterBold: Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null; 
  }

  return (
    <SafeAreaProvider>
      <ToastProvider>
        <SafeAreaView className="flex-1" edges={["top", "bottom"]}>
          <StatusBar style="light" backgroundColor="#000000" />
          <NavigationContainer>
            <Stack.Navigator
              initialRouteName="LogIn"
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: "#000000" },
              }}
            >
              <Stack.Screen name="LogIn" component={LogInScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaView>
      </ToastProvider>
    </SafeAreaProvider>
  );
}
