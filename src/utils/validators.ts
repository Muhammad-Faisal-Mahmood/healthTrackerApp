export const validateHeartRate = (value: number): boolean => {
  return value >= 40 && value <= 200;
};

export const validateSpO2 = (value: number): boolean => {
  return value >= 70 && value <= 100;
};

export const validateTemperature = (value: number): boolean => {
  return value >= 34 && value <= 42;
};

export const validateBloodPressure = (
  systolic: number,
  diastolic: number,
): boolean => {
  return systolic > 0 && diastolic > 0;
};
