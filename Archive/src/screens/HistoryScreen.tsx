import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Button,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { HealthEntry } from "../types/health";
import { checkAlerts } from "../utils/healthLogic";

export default function HistoryScreen() {
  const entries = useSelector((state: RootState) => state.health.entries);

  // Sorting state: 'desc' (Newest first) or 'asc' (Oldest first)
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [selectedEntry, setSelectedEntry] = useState<HealthEntry | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Logic to sort entries based on the date
  const sortedEntries = useMemo(() => {
    return [...entries].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
    });
  }, [entries, sortOrder]);

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"));
  };

  const handlePress = (entry: HealthEntry) => {
    setSelectedEntry(entry);
    setModalVisible(true);
  };

  const renderCard = (entry: HealthEntry) => {
    const alerts = checkAlerts(entry);
    return (
      <TouchableOpacity onPress={() => handlePress(entry)}>
        <View style={styles.card}>
          <Text style={styles.date}>
            {new Date(entry.date).toLocaleDateString()} at{" "}
            {new Date(entry.date).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
          <View style={styles.cardRow}>
            <Text
              style={[styles.field, alerts.highHeartRate && styles.abnormal]}
            >
              HR: {entry.heartRate}
            </Text>
            <Text style={[styles.field, alerts.lowSpO2 && styles.abnormal]}>
              SpO₂: {entry.spo2}%
            </Text>
            <Text
              style={[styles.field, alerts.highTemperature && styles.abnormal]}
            >
              Temp: {entry.temperature}°C
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Sorting Header */}
      <View style={styles.header}>
        <Text style={styles.title}>History Logs</Text>
        <TouchableOpacity style={styles.sortButton} onPress={toggleSortOrder}>
          <Text style={styles.sortButtonText}>
            Sort: {sortOrder === "desc" ? "Newest First ↓" : "Oldest First ↑"}
          </Text>
        </TouchableOpacity>
      </View>

      {entries.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No health entries yet.</Text>
        </View>
      ) : (
        <FlatList
          data={sortedEntries}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 20 }}
          renderItem={({ item }) => renderCard(item)}
        />
      )}

      {/* Modal for full details */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setModalVisible(false)}
      >
        <ScrollView contentContainerStyle={styles.modalContent}>
          <Text style={styles.modalTitle}>Health Entry Details</Text>
          {selectedEntry && (
            <View style={styles.modalDetailsContainer}>
              <Text style={styles.modalField}>
                <Text style={styles.bold}>Date:</Text>{" "}
                {new Date(selectedEntry.date).toLocaleString()}
              </Text>
              <Text
                style={[
                  styles.modalField,
                  checkAlerts(selectedEntry).highHeartRate && styles.abnormal,
                ]}
              >
                <Text style={styles.bold}>Heart Rate:</Text>{" "}
                {selectedEntry.heartRate} bpm
              </Text>
              <Text style={styles.modalField}>
                <Text style={styles.bold}>Blood Pressure:</Text>{" "}
                {selectedEntry.systolic}/{selectedEntry.diastolic} mmHg
              </Text>
              <Text
                style={[
                  styles.modalField,
                  checkAlerts(selectedEntry).lowSpO2 && styles.abnormal,
                ]}
              >
                <Text style={styles.bold}>SpO₂:</Text> {selectedEntry.spo2}%
              </Text>
              <Text
                style={[
                  styles.modalField,
                  checkAlerts(selectedEntry).highTemperature && styles.abnormal,
                ]}
              >
                <Text style={styles.bold}>Temperature:</Text>{" "}
                {selectedEntry.temperature} °C
              </Text>
              <Text style={styles.modalField}>
                <Text style={styles.bold}>Symptoms:</Text>{" "}
                {selectedEntry.symptoms.length > 0
                  ? selectedEntry.symptoms.join(", ")
                  : "None"}
              </Text>
              <Text style={styles.modalField}>
                <Text style={styles.bold}>Notes:</Text>{" "}
                {selectedEntry.notes || "No notes provided"}
              </Text>
            </View>
          )}
          <View style={{ marginTop: 30 }}>
            <Button
              title="Close"
              color="#2196F3"
              onPress={() => setModalVisible(false)}
            />
          </View>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: { fontSize: 20, fontWeight: "bold" },
  sortButton: {
    backgroundColor: "#e3f2fd",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  sortButtonText: { color: "#1976d2", fontWeight: "600", fontSize: 12 },
  card: {
    padding: 15,
    borderRadius: 12,
    backgroundColor: "#fcfcfc",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    // Elevation for Android
    elevation: 2,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  date: { fontSize: 13, color: "#666", marginBottom: 5 },
  field: { fontSize: 15, fontWeight: "500" },
  abnormal: { color: "#d32f2f", fontWeight: "bold" },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 16, color: "#888" },
  modalContent: { padding: 30, backgroundColor: "#fff", flexGrow: 1 },
  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#333",
  },
  modalDetailsContainer: {
    backgroundColor: "#f9f9f9",
    padding: 20,
    borderRadius: 15,
  },
  modalField: { fontSize: 16, marginBottom: 12, color: "#444" },
  bold: { fontWeight: "bold", color: "#000" },
});
