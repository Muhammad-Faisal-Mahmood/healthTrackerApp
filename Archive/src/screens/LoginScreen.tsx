import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../store/authSlice";

const REQUIRED_EMAIL = "admin@example.com";
const REQUIRED_PASS = "123456";

export default function LoginScreen() {
  const dispatch = useDispatch();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    let newErrors: Record<string, string> = {};

    if (!username.trim()) {
      newErrors.username = "Username is required";
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (!validateForm()) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (
        email.toLowerCase() === REQUIRED_EMAIL &&
        password === REQUIRED_PASS
      ) {
        dispatch(loginSuccess({ name: username }));
      } else {
        setErrors({
          general: `Access Denied. Use ${REQUIRED_EMAIL} and ${REQUIRED_PASS}`,
        });
      }
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Enter your details to continue</Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>📋 Required Credentials:</Text>
            <Text style={styles.infoText}>
              📧 Email: <Text style={styles.bold}>{REQUIRED_EMAIL}</Text>
            </Text>
            <Text style={styles.infoText}>
              🔑 Pass: <Text style={styles.bold}>{REQUIRED_PASS}</Text>
            </Text>
          </View>

          {errors.general && (
            <View style={styles.generalErrorBox}>
              <Text style={styles.errorTextCenter}>{errors.general}</Text>
            </View>
          )}

          <Text style={styles.label}>Username</Text>
          <TextInput
            placeholder="e.g. HealthTrackerUser"
            value={username}
            onChangeText={setUsername}
            style={[styles.input, errors.username ? styles.inputError : null]}
          />
          {errors.username && (
            <Text style={styles.errorText}>{errors.username}</Text>
          )}

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            placeholder="admin@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={[styles.input, errors.email ? styles.inputError : null]}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

          <Text style={styles.label}>Password</Text>
          <TextInput
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={[styles.input, errors.password ? styles.inputError : null]}
          />
          {errors.password && (
            <Text style={styles.errorText}>{errors.password}</Text>
          )}

          <View style={styles.buttonContainer}>
            {loading ? (
              <ActivityIndicator size="large" color="#2196F3" />
            ) : (
              <Button title="Login" color="#2196F3" onPress={handleLogin} />
            )}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: "#e3f2fd",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#2196F3",
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1976d2",
    marginBottom: 5,
  },
  infoText: { fontSize: 13, color: "#1976d2" },
  bold: { fontWeight: "bold" },
  label: { fontWeight: "600", marginBottom: 5, marginTop: 15, color: "#444" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },
  inputError: { borderColor: "#ff4d4d", backgroundColor: "#fffafa" },
  errorText: { color: "#ff4d4d", fontSize: 12, marginTop: 4 },
  generalErrorBox: {
    backgroundColor: "#ffebee",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  errorTextCenter: {
    color: "#d32f2f",
    textAlign: "center",
    fontSize: 13,
    fontWeight: "600",
  },
  buttonContainer: { marginTop: 30 },
});
