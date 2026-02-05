import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { TextInput, Button, Text, Surface } from "react-native-paper";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function RegisterPage() {
  const router = useRouter();
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Tombol Back */}
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.replace("/")}
      >
        <Ionicons name="arrow-back" size={24} color="#2563eb" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Surface style={styles.surface} elevation={4}>
        <View style={styles.header}>
          <Text variant="headlineLarge" style={styles.title}>
            Create Account
          </Text>
          <Text variant="bodyMedium" style={styles.subtitle}>
            Fill in your details to get started
          </Text>
        </View>

        {msg && (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={18} color="#ef4444" />
            <Text variant="bodyMedium" style={styles.errorText}>
              {msg}
            </Text>
          </View>
        )}

        <View style={styles.form}>
          {/* Nama */}
          <View style={styles.inputContainer}>
            <Text variant="bodyMedium" style={styles.label}>
              Nama Lengkap
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Enter your full name"
              value={nama}
              onChangeText={setNama}
              autoCapitalize="words"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              left={<TextInput.Icon icon="account" color="#9ca3af" />}
              theme={{
                colors: {
                  primary: "#2563eb",
                  outline: "#d1d5db",
                },
              }}
            />
          </View>

          {/* Kelas */}
          <View style={styles.inputContainer}>
            <Text variant="bodyMedium" style={styles.label}>
              Kelas
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Enter your class"
              value={kelas}
              onChangeText={setKelas}
              style={styles.input}
              outlineStyle={styles.inputOutline}
              left={<TextInput.Icon icon="school" color="#9ca3af" />}
              theme={{
                colors: {
                  primary: "#2563eb",
                  outline: "#d1d5db",
                },
              }}
            />
          </View>

          {/* Email */}
          <View style={styles.inputContainer}>
            <Text variant="bodyMedium" style={styles.label}>
              Email
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              left={<TextInput.Icon icon="email-outline" color="#9ca3af" />}
              theme={{
                colors: {
                  primary: "#2563eb",
                  outline: "#d1d5db",
                },
              }}
            />
          </View>

          {/* Password */}
          <View style={styles.inputContainer}>
            <Text variant="bodyMedium" style={styles.label}>
              Password
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={styles.input}
              outlineStyle={styles.inputOutline}
              left={<TextInput.Icon icon="lock-outline" color="#9ca3af" />}
              theme={{
                colors: {
                  primary: "#2563eb",
                  outline: "#d1d5db",
                },
              }}
            />
          </View>

          {/* Button Register */}
          <Button
            mode="contained"
            onPress={() => router.replace("/(tabs)/homepage")}
            style={styles.button}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
            buttonColor="#2563eb"
            icon="arrow-right"
          >
            Create Account
          </Button>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <Text variant="bodySmall" style={styles.footerText}>
            Already have an account?{" "}
            <Text 
              style={styles.linkText}
              onPress={() => router.replace("/login")}
            >
              Login here
            </Text>
          </Text>
        </View>
      </Surface>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f9fafb",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    flexDirection: "row",
    alignItems: "center",
    zIndex: 10,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backText: {
    marginLeft: 6,
    fontSize: 16,
    color: "#2563eb",
    fontWeight: "600",
  },
  surface: {
    width: "100%",
    maxWidth: 440,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 32,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  header: {
    marginBottom: 28,
  },
  title: {
    textAlign: "center",
    color: "#2563eb",
    fontWeight: "bold",
    marginBottom: 8,
    fontSize: 28,
  },
  subtitle: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: 14,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fef2f2",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#fecaca",
  },
  errorText: {
    color: "#ef4444",
    marginLeft: 8,
    fontSize: 13,
  },
  form: {
    width: "100%",
  },
  inputContainer: {
    marginBottom: 18,
  },
  label: {
    marginBottom: 8,
    fontWeight: "600",
    color: "#374151",
    fontSize: 14,
  },
  input: {
    backgroundColor: "#ffffff",
    fontSize: 15,
  },
  inputOutline: {
    borderRadius: 12,
    borderWidth: 1.5,
  },
  button: {
    borderRadius: 12,
    marginTop: 8,
    elevation: 2,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e5e7eb",
  },
  dividerText: {
    marginHorizontal: 16,
    color: "#9ca3af",
    fontSize: 13,
    fontWeight: "500",
  },
  footerText: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: 14,
  },
  linkText: {
    color: "#2563eb",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});