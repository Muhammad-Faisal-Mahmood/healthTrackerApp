import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { HealthEntry } from "../types/health";

interface Props {
  entry: HealthEntry;
}

export default function LatestEntryCard({ entry }: Props) {
  const isAbnormal = (
    value: number,
    type: "heartRate" | "spo2" | "temperature",
  ) => {
    if (type === "heartRate") return value > 120;
    if (type === "spo2") return value < 90;
    if (type === "temperature") return value > 39;
    return false;
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Latest Health Entry</Text>

      <Text
        style={[
          styles.field,
          isAbnormal(entry.heartRate, "heartRate") && styles.abnormal,
        ]}
      >
        Heart Rate: {entry.heartRate} bpm
      </Text>

      <Text
        style={[
          styles.field,
          isAbnormal(entry.spo2, "spo2") && styles.abnormal,
        ]}
      >
        SpO₂: {entry.spo2}%
      </Text>

      <Text
        style={[
          styles.field,
          isAbnormal(entry.temperature, "temperature") && styles.abnormal,
        ]}
      >
        Temperature: {entry.temperature} °C
      </Text>

      <Text style={styles.field}>
        Blood Pressure: {entry.systolic}/{entry.diastolic} mmHg
      </Text>

      {entry.symptoms.length > 0 && (
        <Text style={styles.field}>Symptoms: {entry.symptoms.join(", ")}</Text>
      )}

      {entry.notes ? (
        <Text style={styles.field}>Notes: {entry.notes}</Text>
      ) : null}

      <Text style={styles.date}>
        Date: {new Date(entry.date).toLocaleString()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
    marginVertical: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  field: { fontSize: 16, marginBottom: 5 },
  abnormal: { color: "red", fontWeight: "bold" },
  date: { fontSize: 14, color: "#555", marginTop: 10 },
});
