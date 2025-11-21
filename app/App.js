// App.js — dengan SplashScreen + Profile tab tetap ada
import "react-native-gesture-handler";
import { useEffect } from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Ionicons from "@expo/vector-icons/Ionicons";
import { enableScreens } from "react-native-screens";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Screens
import MonitoringScreen from "./src/screens/MonitoringScreen.js";
import ControlScreen from "./src/screens/ControlScreen.js";
import LoginScreen from "./src/screens/LoginScreen.js";
import ProfileScreen from "./src/screens/ProfileScreen.js";
import SplashScreen from "./src/screens/SplashScreen.js";

// Config
import { assertConfig } from "./src/services/config.js";

enableScreens(true);

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// =============================
// BOTTOM TABS (Main Tabs)
// =============================
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        headerTitle: "IOTWatch",
        headerTitleAlign: "center",
        headerTintColor: "#1f2937",
        headerStyle: { backgroundColor: "#f8f9fb" },
        headerTitleStyle: { fontWeight: "600", fontSize: 18 },

        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#94a3b8",

        tabBarIcon: ({ color, size }) => {
          let iconName = "ellipse";
          if (route.name === "Monitoring") iconName = "analytics";
          else if (route.name === "Control") iconName = "options";
          else if (route.name === "Profile") iconName = "person";
          else if (route.name === "Login") iconName = "log-in";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Monitoring" component={MonitoringScreen} />
      <Tab.Screen name="Control" component={ControlScreen} />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "Profil" }}
      />

<Tab.Screen
  name="Login"
  component={LoginScreen}
  options={{
    title: "Login",
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="log-in-outline" size={size} color={color} />
    ),
  }}
/>

    </Tab.Navigator>
  );
}

// =============================
// MAIN APP
// =============================
export default function App() {
  useEffect(() => {
    assertConfig();
  }, []);

  const theme = {
    ...DefaultTheme,
    colors: { ...DefaultTheme.colors, background: "#f8f9fb" },
  };

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer theme={theme}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            {/* Splash screen muncul dulu */}
            <Stack.Screen name="Splash" component={SplashScreen} />

            {/* Setelah Splash → Tab Navigator */}
            <Stack.Screen name="MainTabs" component={MainTabs} />
          </Stack.Navigator>
        </NavigationContainer>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
