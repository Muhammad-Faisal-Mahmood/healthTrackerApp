import { HealthEntry, HealthAlertStatus } from "../types/health";

export const checkAlerts = (entry: HealthEntry): HealthAlertStatus => {
  return {
    highHeartRate: entry.heartRate > 120,
    lowSpO2: entry.spo2 < 90,
    highTemperature: entry.temperature > 39,
  };
};

export const hasAnyAlert = (alerts: HealthAlertStatus): boolean => {
  return alerts.highHeartRate || alerts.lowSpO2 || alerts.highTemperature;
};
