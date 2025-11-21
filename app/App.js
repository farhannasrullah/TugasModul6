// App.js — updated: Profile tab always visible
import { useEffect } from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";
import { enableScreens } from "react-native-screens";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { MonitoringScreen } from "./src/screens/MonitoringScreen.js";
import { ControlScreen } from "./src/screens/ControlScreen.js";
import LoginScreen from "./src/screens/LoginScreen.js";
import ProfileScreen from "./src/screens/ProfileScreen.js";
import { assertConfig } from "./src/services/config.js";

const Tab = createBottomTabNavigator();

enableScreens(true);

export default function App() {
  useEffect(() => {
    assertConfig();
  }, []);

  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: "#f8f9fb",
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={theme}>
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
              // pilih ikon berdasarkan nama route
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
          {/* PROFILE: sekarang selalu tampil di tab bar */}
          <Tab.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              title: "Profil",
            }}
          />
          {/* Login route tetap disembunyikan karena dipanggil hanya saat perlu */}
          <Tab.Screen
            name="Login"
            component={LoginScreen}
            options={{
              tabBarButton: () => null,
              headerShown: true,
              title: "Login",
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
