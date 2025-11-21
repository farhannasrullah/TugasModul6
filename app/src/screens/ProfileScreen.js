// src/screens/ProfileScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, Button, ActivityIndicator, Alert, StyleSheet } from "react-native";
import * as SecureStore from "expo-secure-store";
import { createClient } from "@supabase/supabase-js";
import Ionicons from "@expo/vector-icons/Ionicons";


// Ganti nilai ini sesuai projectmu (atau pindahkan ke config.js)
const SUPABASE_URL = "https://byqqofioguidaijxpqah.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5cXFvZmlvZ3VpZGFpanhwcWFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0NzE2NzksImV4cCI6MjA3ODA0NzY3OX0.P8UKoy8A23zAS6cCS0Pe-Z9TZtcoARaD1NwS4ciOAs0";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Ambil profile berdasarkan access token yang tersimpan
  const loadProfile = async () => {
    setLoading(true);
    try {
      const token = await SecureStore.getItemAsync("access_token");
      if (!token) {
        Alert.alert("Akses ditolak", "Silakan login untuk melihat profil.", [
          { text: "OK", onPress: () => navigation.navigate("Login") },
        ]);
        setLoading(false);
        return;
      }

      // Supabase v2: getUser menerima access token
      const { data, error } = await supabase.auth.getUser(token);
      if (error) {
        console.error("supabase getUser error:", error);
        Alert.alert("Error", "Gagal memuat profil. Silakan login ulang.");
        // token mungkin kadaluarsa — hapus dan arahkan ke login
        await SecureStore.deleteItemAsync("access_token");
        navigation.navigate("Login");
        setLoading(false);
        return;
      }

      setUser(data?.user ?? null);
    } catch (err) {
      console.error("loadProfile exception:", err);
      Alert.alert("Error", "Terjadi kesalahan saat memuat profil.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
    // juga fokus ulang ketika screen di-focus bisa di-handle dengan listener,
    // tapi untuk minimal implementasi ini cukup useEffect.
  }, []);
  // Tambahkan tombol Refresh di header
    useEffect(() => {
        navigation.setOptions({
        headerRight: () => (
            <Ionicons
            name="refresh"
            size={24}
            color="#2563eb"
            style={{ marginRight: 16 }}
            onPress={loadProfile}
            />
        ),
        });
    }, [navigation, loadProfile]);
  

  const logout = async () => {
    // Hanya hapus token lokal — Supabase session di server tetap ada, tapi token lokal direvoke dengan menghapus
    await SecureStore.deleteItemAsync("access_token");
    setUser(null);
    Alert.alert("Logout", "Anda telah logout.");
    navigation.navigate("Monitoring");
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={{ marginBottom: 12 }}>Tidak ada profil tersedia.</Text>
        <Button title="Login" onPress={() => navigation.navigate("Login")} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil Pengguna</Text>

      <View style={styles.row}>
        <Text style={styles.label}>ID</Text>
        <Text style={styles.value}>{user.id}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user.email ?? "-"}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Verified</Text>
        <Text style={styles.value}>{user.email_confirmed_at ? "Ya" : "Tidak"}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Created at</Text>
        <Text style={styles.value}>
          {user?.created_at ? new Date(user.created_at).toLocaleString() : "-"}
        </Text>
      </View>

      <View style={{ marginTop: 24 }}>
        <Button title="Logout" onPress={logout} color="#c82333" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  container: { flex: 1, padding: 16, backgroundColor: "#f8f9fb" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 20 },
  row: { marginBottom: 12 },
  label: { fontWeight: "600", color: "#444" },
  value: { marginTop: 4, color: "#111" },
});
