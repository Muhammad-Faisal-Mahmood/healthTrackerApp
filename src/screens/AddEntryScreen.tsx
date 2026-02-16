import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from "react-native";
import { useDispatch } from "react-redux";
import { addEntry } from "../store/healthSlice";
import {
  validateHeartRate,
  validateSpO2,
  validateTemperature,
  validateBloodPressure,
} from "../utils/validators";
import { checkAlerts, hasAnyAlert } from "../utils/healthLogic";

const SYMPTOMS_LIST = [
  "Fever",
  "Cough",
  "Headache",
  "Fatigue",
  "Shortness of Breath",
];

export default function AddEntryScreen() {
  const dispatch = useDispatch();

  // Form State
  const [heartRate, setHeartRate] = useState("");
  const [systolic, setSystolic] = useState("");
  const [diastolic, setDiastolic] = useState("");
  const [spo2, setSpO2] = useState("");
  const [temperature, setTemperature] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  // Validation & Modal State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showHealthModal, setShowHealthModal] = useState(false);

  const toggleSymptom = (symptom: string) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const validateForm = () => {
    let newErrors: Record<string, string> = {};
    if (!heartRate) newErrors.heartRate = "Required";
    if (!systolic || !diastolic) newErrors.bp = "Both BP values required";
    if (!spo2) newErrors.spo2 = "Required";
    if (!temperature) newErrors.temperature = "Required";

    if (heartRate && !validateHeartRate(Number(heartRate)))
      newErrors.heartRate = "Invalid HR (40-200)";
    if (spo2 && !validateSpO2(Number(spo2)))
      newErrors.spo2 = "Invalid SpO₂ (70-100)";
    if (temperature && !validateTemperature(Number(temperature)))
      newErrors.temperature = "Invalid Temp (34-42)";
    if (
      systolic &&
      diastolic &&
      !validateBloodPressure(Number(systolic), Number(diastolic))
    ) {
      newErrors.bp = "Invalid BP values";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const entry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      heartRate: Number(heartRate),
      systolic: Number(systolic),
      diastolic: Number(diastolic),
      spo2: Number(spo2),
      temperature: Number(temperature),
      symptoms: selectedSymptoms,
      notes,
    };

    // 1. Dispatch to Store
    dispatch(addEntry(entry));

    // 2. Logic: Show Modal if Alerts exist, otherwise standard browser alert for success
    const alerts = checkAlerts(entry);
    if (hasAnyAlert(alerts)) {
      setShowHealthModal(true);
    } else {
      Alert.alert("Success", "Health entry saved successfully");
      clearForm();
    }
  };

  const clearForm = () => {
    setHeartRate("");
    setSystolic("");
    setDiastolic("");
    setSpO2("");
    setTemperature("");
    setNotes("");
    setSelectedSymptoms([]);
    setErrors({});
  };

  const ErrorLabel = ({ field }: { field: string }) =>
    errors[field] ? (
      <Text style={styles.errorText}>{errors[field]}</Text>
    ) : null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* --- FORM INPUTS --- */}
      <Text style={styles.label}>Heart Rate (bpm)</Text>
      <TextInput
        placeholder="e.g. 72"
        keyboardType="numeric"
        value={heartRate}
        onChangeText={setHeartRate}
        style={[styles.input, errors.heartRate ? styles.inputError : null]}
      />
      <ErrorLabel field="heartRate" />

      <Text style={styles.label}>Blood Pressure (Sys/Dia)</Text>
      <View style={styles.row}>
        <TextInput
          placeholder="Sys"
          keyboardType="numeric"
          value={systolic}
          onChangeText={setSystolic}
          style={[
            styles.input,
            { flex: 1, marginRight: 5 },
            errors.bp ? styles.inputError : null,
          ]}
        />
        <TextInput
          placeholder="Dia"
          keyboardType="numeric"
          value={diastolic}
          onChangeText={setDiastolic}
          style={[
            styles.input,
            { flex: 1, marginLeft: 5 },
            errors.bp ? styles.inputError : null,
          ]}
        />
      </View>
      <ErrorLabel field="bp" />

      <Text style={styles.label}>SpO₂ (%)</Text>
      <TextInput
        placeholder="e.g. 98"
        keyboardType="numeric"
        value={spo2}
        onChangeText={setSpO2}
        style={[styles.input, errors.spo2 ? styles.inputError : null]}
      />
      <ErrorLabel field="spo2" />

      <Text style={styles.label}>Temperature (°C)</Text>
      <TextInput
        placeholder="e.g. 36.5"
        keyboardType="numeric"
        value={temperature}
        onChangeText={setTemperature}
        style={[styles.input, errors.temperature ? styles.inputError : null]}
      />
      <ErrorLabel field="temperature" />

      <Text style={styles.label}>Symptoms</Text>
      <View style={styles.symptomContainer}>
        {SYMPTOMS_LIST.map((s) => (
          <TouchableOpacity
            key={s}
            onPress={() => toggleSymptom(s)}
            style={[
              styles.symptomBadge,
              selectedSymptoms.includes(s) && styles.symptomBadgeActive,
            ]}
          >
            <Text
              style={[
                styles.symptomText,
                selectedSymptoms.includes(s) && styles.symptomTextActive,
              ]}
            >
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button
        title="Save Health Entry"
        color="#2196F3"
        onPress={handleSubmit}
      />

      {/* --- ALERT MODAL --- */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showHealthModal}
        onRequestClose={() => setShowHealthModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>⚠️ Health Alert</Text>
            <Text style={styles.modalText}>
              Abnormal health values detected. Your entry has been saved, but
              please monitor your condition closely or consult a doctor.
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowHealthModal(false);
                clearForm();
              }}
            >
              <Text style={styles.modalButtonText}>I Understand</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },
  label: { fontWeight: "600", marginBottom: 5, marginTop: 10, color: "#333" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  inputError: { borderColor: "#ff4d4d", backgroundColor: "#fffafa" },
  errorText: { color: "#ff4d4d", fontSize: 12, marginTop: 2 },
  row: { flexDirection: "row" },
  symptomContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 15,
  },
  symptomBadge: {
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 8,
    marginBottom: 8,
  },
  symptomBadgeActive: { backgroundColor: "#2196F3", borderColor: "#2196F3" },
  symptomText: { color: "#666" },
  symptomTextActive: { color: "#fff", fontWeight: "bold" },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)", // Darkens the background
  },
  modalView: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#d32f2f",
    marginBottom: 15,
  },
  modalText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#444",
    lineHeight: 22,
  },
  modalButton: {
    backgroundColor: "#2196F3",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  modalButtonText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
