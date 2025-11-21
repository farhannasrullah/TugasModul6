import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MonitoringScreen from "../screens/MonitoringScreen";
import ControlScreen from "../screens/ControlScreen";
import ProfileScreen from "../screens/ProfileScreen";
import LoginScreen from "../screens/LoginScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Monitoring" component={MonitoringScreen} />
      <Tab.Screen name="Control" component={ControlScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Login" component={LoginScreen} />

    </Tab.Navigator>
  );
}
