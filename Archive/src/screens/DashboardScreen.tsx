import React, { useEffect } from "react";
import { View, Text, Button, ScrollView, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { loadEntries, saveEntries } from "../services/storage";
import { setEntries } from "../store/healthSlice";
import LatestEntryCard from "../components/latestEntryCard";

type Props = NativeStackScreenProps<RootStackParamList, "Dashboard">;

export default function DashboardScreen({ navigation }: Props) {
  const dispatch = useDispatch();

  const user = useSelector((state: RootState) => state.auth.user);
  const entries = useSelector((state: RootState) => state.health.entries);
  const latestEntry = entries[0];

  // Load entries from AsyncStorage
  useEffect(() => {
    const init = async () => {
      const storedEntries = await loadEntries();
      if (storedEntries.length) {
        dispatch(setEntries(storedEntries));
      }
    };
    init();
  }, [dispatch]);

  // Save entries whenever they change
  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.welcome}>Welcome, {user?.name} 👋</Text>
      <Text style={styles.subtitle}>Have a good one today!</Text>

      {latestEntry ? (
        <LatestEntryCard entry={latestEntry} />
      ) : (
        <Text style={styles.noEntry}>No health data recorded yet.</Text>
      )}

      <View style={styles.buttonContainer}>
        <Button
          title="Add Health Entry"
          onPress={() => navigation.navigate("AddEntry")}
        />
        <View style={{ height: 10 }} />
        <Button
          title="View History"
          onPress={() => navigation.navigate("History")}
        />
        <View style={{ height: 10 }} />
        <Button
          title="Test Mock Api"
          onPress={() => navigation.navigate("JsonApi")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  welcome: { fontSize: 24, fontWeight: "bold", marginBottom: 5 },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 15 },
  noEntry: { marginVertical: 20, fontSize: 16, color: "#888" },
  buttonContainer: { marginTop: 20 },
});
