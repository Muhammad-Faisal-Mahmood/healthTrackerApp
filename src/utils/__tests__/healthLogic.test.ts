import { checkAlerts, hasAnyAlert } from "../healthLogic";
import { HealthEntry } from "../../types/health";

describe("Health Logic", () => {
  const baseEntry: HealthEntry = {
    id: "1",
    heartRate: 80,
    spo2: 95,
    temperature: 36.5,
    systolic: 120,
    diastolic: 80,
    symptoms: [],
    notes: "",
    date: new Date().toISOString(),
  };

  test("returns false for hasAnyAlert when all vitals are normal", () => {
    const alerts = checkAlerts(baseEntry);
    expect(hasAnyAlert(alerts)).toBe(false);
    expect(alerts.highHeartRate).toBe(false);
    expect(alerts.lowSpO2).toBe(false);
    expect(alerts.highTemperature).toBe(false);
  });

  describe("Individual Alerts", () => {
    test("detects high heart rate (> 120)", () => {
      const entry = { ...baseEntry, heartRate: 121 };
      const alerts = checkAlerts(entry);
      expect(alerts.highHeartRate).toBe(true);
      expect(hasAnyAlert(alerts)).toBe(true);
    });

    test("detects low SpO2 (< 90)", () => {
      const entry = { ...baseEntry, spo2: 89 };
      const alerts = checkAlerts(entry);
      expect(alerts.lowSpO2).toBe(true);
      expect(hasAnyAlert(alerts)).toBe(true);
    });

    test("detects high temperature (> 39)", () => {
      const entry = { ...baseEntry, temperature: 39.1 };
      const alerts = checkAlerts(entry);
      expect(alerts.highTemperature).toBe(true);
      expect(hasAnyAlert(alerts)).toBe(true);
    });
  });

  describe("Boundary Conditions", () => {
    test("does not trigger alert at exactly the threshold (Normal limits)", () => {
      const entry: HealthEntry = {
        ...baseEntry,
        heartRate: 120, // Threshold is > 120
        spo2: 90, // Threshold is < 90
        temperature: 39, // Threshold is > 39
      };
      const alerts = checkAlerts(entry);
      expect(hasAnyAlert(alerts)).toBe(false);
    });
  });

  describe("Multiple Alerts", () => {
    test("detects when multiple vitals are abnormal", () => {
      const entry: HealthEntry = {
        ...baseEntry,
        heartRate: 140,
        spo2: 85,
      };
      const alerts = checkAlerts(entry);
      expect(alerts.highHeartRate).toBe(true);
      expect(alerts.lowSpO2).toBe(true);
      expect(alerts.highTemperature).toBe(false);
      expect(hasAnyAlert(alerts)).toBe(true);
    });
  });
});
