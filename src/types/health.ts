export interface HealthEntry {
  id: string;
  date: string; // ISO string

  heartRate: number; // bpm
  systolic: number; // blood pressure
  diastolic: number; // blood pressure

  spo2: number; // %
  temperature: number; // °C

  symptoms: string[];
  notes?: string;
}

export interface HealthAlertStatus {
  highHeartRate: boolean;
  lowSpO2: boolean;
  highTemperature: boolean;
}
