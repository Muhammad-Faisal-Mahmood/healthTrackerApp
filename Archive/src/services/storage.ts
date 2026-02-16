import AsyncStorage from "@react-native-async-storage/async-storage";
import { HealthEntry } from "../types/health";

const ENTRY_KEY = "HEALTH_ENTRIES";
const AUTH_KEY = "AUTH_USER";

export const saveEntries = async (entries: HealthEntry[]) => {
  await AsyncStorage.setItem(ENTRY_KEY, JSON.stringify(entries));
};

export const loadEntries = async (): Promise<HealthEntry[]> => {
  const data = await AsyncStorage.getItem(ENTRY_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveUser = async (user: { name: string } | null) => {
  if (user) {
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(user));
  } else {
    await AsyncStorage.removeItem(AUTH_KEY);
  }
};

export const loadUser = async (): Promise<{ name: string } | null> => {
  const data = await AsyncStorage.getItem(AUTH_KEY);
  return data ? JSON.parse(data) : null;
};
