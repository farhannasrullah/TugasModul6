import React from "react";
import { View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

const tabs = ["Monitoring", "Control", "Profile","Login"];

export default function GestureWrapper({ children, navigation, route }) {
  const idx = tabs.indexOf(route.name);

  const panGesture = Gesture.Pan().onEnd((event) => {
    const { translationX, velocityX } = event;

    if (translationX < -50 && Math.abs(velocityX) > 200) {
      const next = tabs[idx + 1];
      if (next) navigation.navigate(next);
    }

    if (translationX > 50 && Math.abs(velocityX) > 200) {
      const prev = tabs[idx - 1];
      if (prev) navigation.navigate(prev);
    }
  });

  return (
    <GestureDetector gesture={panGesture}>
      <View style={{ flex: 1 }}>{children}</View>
    </GestureDetector>
  );
}
