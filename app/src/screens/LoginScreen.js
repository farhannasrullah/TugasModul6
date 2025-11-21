// src/screens/LoginScreen.js

// src/screens/LoginScreen.js (updated)
import React, { useState } from "react";
import { View, TextInput, Button, Text, Alert, StyleSheet } from "react-native";
import * as SecureStore from "expo-secure-store";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://byqqofioguidaijxpqah.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5cXFvZmlvZ3VpZGFpanhwcWFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0NzE2NzksImV4cCI6MjA3ODA0NzY3OX0.P8UKoy8A23zAS6cCS0Pe-Z9TZtcoARaD1NwS4ciOAs0";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Email dan password harus diisi.");
      return;
    }

    setLoading(true);
    try {
      // panggil supabase sign in
      const res = await supabase.auth.signInWithPassword({ email, password });

      // debug: print response ke console (bisa dilihat di Metro / device logs)
      console.log("supabase signInWithPassword response:", res);

      // Supabase v2: response shape { data, error }
      if (res.error) {
        Alert.alert("Login failed", res.error.message || "Unknown error");
        return;
      }

      const token = res.data?.session?.access_token;
      if (!token) {
        Alert.alert("Login failed", "No access token received from Supabase.");
        return;
      }

      // simpan token aman
      await SecureStore.setItemAsync("access_token", token);

      Alert.alert("Login success", "You are now logged in");
      navigation.goBack();
    } catch (err) {
      console.error("Login exception:", err);
      Alert.alert("Login error", err?.message || String(err));
    } finally {
      // pastikan loading selalu dimatikan
      setLoading(false);
    }
  };

  const continueAsGuest = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Text>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Text>Password</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title={loading ? "Logging in..." : "Login"} onPress={login} disabled={loading} />
      <View style={{ height: 12 }} />
      <Button title="Continue as Guest" onPress={continueAsGuest} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, justifyContent: "center" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#d0d0d0",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
});
