import {
  validateHeartRate,
  validateSpO2,
  validateTemperature,
  validateBloodPressure,
} from "../validators";

describe("Health Validation Logic", () => {
  describe("validateHeartRate", () => {
    test("returns true for valid heart rates", () => {
      expect(validateHeartRate(70)).toBe(true);
      expect(validateHeartRate(40)).toBe(true);
      expect(validateHeartRate(200)).toBe(true);
    });

    test("returns false for out-of-range heart rates", () => {
      expect(validateHeartRate(39)).toBe(false);
      expect(validateHeartRate(201)).toBe(false);
      expect(validateHeartRate(-1)).toBe(false);
    });
  });

  describe("validateSpO2", () => {
    test("returns true for valid SpO2 levels", () => {
      expect(validateSpO2(95)).toBe(true);
      expect(validateSpO2(70)).toBe(true); // Boundary
      expect(validateSpO2(100)).toBe(true); // Boundary
    });

    test("returns false for invalid SpO2 levels", () => {
      expect(validateSpO2(69)).toBe(false);
      expect(validateSpO2(101)).toBe(false);
    });
  });

  describe("validateTemperature", () => {
    test("returns true for valid temperatures", () => {
      expect(validateTemperature(36.5)).toBe(true);
      expect(validateTemperature(34)).toBe(true); // Boundary
      expect(validateTemperature(42)).toBe(true); // Boundary
    });

    test("returns false for extreme/invalid temperatures", () => {
      expect(validateTemperature(33.9)).toBe(false);
      expect(validateTemperature(42.1)).toBe(false);
    });
  });

  describe("validateBloodPressure", () => {
    test("returns true for positive pressure values", () => {
      expect(validateBloodPressure(120, 80)).toBe(true);
      expect(validateBloodPressure(1, 1)).toBe(true); // Minimum valid
    });

    test("returns false if either value is zero or negative", () => {
      expect(validateBloodPressure(0, 80)).toBe(false);
      expect(validateBloodPressure(120, 0)).toBe(false);
      expect(validateBloodPressure(-10, 80)).toBe(false);
    });
  });
});
