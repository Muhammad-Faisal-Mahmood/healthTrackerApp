import React from "react";
import { render } from "@testing-library/react-native";
import LatestEntryCard from "../../components/latestEntryCard";
import { HealthEntry } from "../../types/health";

const normalEntry: HealthEntry = {
  id: "1",
  heartRate: 80,
  spo2: 95,
  temperature: 37,
  systolic: 120,
  diastolic: 80,
  symptoms: [],
  notes: "",
  date: "2024-01-01T12:00:00.000Z",
};

const abnormalEntry: HealthEntry = {
  ...normalEntry,
  heartRate: 130, // Abnormal > 120
  spo2: 88, // Abnormal < 90
  temperature: 40, // Abnormal > 39
  symptoms: ["Cough", "Fever"],
  notes: "Feeling tired",
};

describe("LatestEntryCard", () => {
  it("renders the title and basic vitals", () => {
    const { getByText } = render(<LatestEntryCard entry={normalEntry} />);
    expect(getByText("Latest Health Entry")).toBeTruthy();
    expect(getByText(/Heart Rate: 80 bpm/i)).toBeTruthy();
  });

  it("applies 'abnormal' styling to high heart rate and low SpO2", () => {
    const { getByText } = render(<LatestEntryCard entry={abnormalEntry} />);

    const hrText = getByText(/Heart Rate: 130 bpm/i);
    const spo2Text = getByText(/SpO₂: 88%/i);
    const tempText = getByText(/Temperature: 40 °C/i);

    // Check for the specific color style defined in your component
    expect(hrText.props.style).toContainEqual({
      color: "red",
      fontWeight: "bold",
    });
    expect(spo2Text.props.style).toContainEqual({
      color: "red",
      fontWeight: "bold",
    });
    expect(tempText.props.style).toContainEqual({
      color: "red",
      fontWeight: "bold",
    });
  });

  it("does NOT apply 'abnormal' styling when vitals are normal", () => {
    const { getByText } = render(<LatestEntryCard entry={normalEntry} />);

    const hrText = getByText(/Heart Rate: 80 bpm/i);
    // It should contain the base 'field' style but NOT the 'abnormal' style
    expect(hrText.props.style).not.toContainEqual({
      color: "red",
      fontWeight: "bold",
    });
  });

  it("conditionally renders symptoms and notes only when present", () => {
    // 1. Test with symptoms and notes
    const { getByText, rerender, queryByText } = render(
      <LatestEntryCard entry={abnormalEntry} />,
    );
    expect(getByText(/Symptoms: Cough, Fever/i)).toBeTruthy();
    expect(getByText(/Notes: Feeling tired/i)).toBeTruthy();

    // 2. Test without symptoms and notes (using normalEntry)
    rerender(<LatestEntryCard entry={normalEntry} />);
    expect(queryByText(/Symptoms:/i)).toBeNull();
    expect(queryByText(/Notes:/i)).toBeNull();
  });

  it("correctly formats the blood pressure string", () => {
    const { getByText } = render(<LatestEntryCard entry={normalEntry} />);
    expect(getByText(/Blood Pressure: 120\/80 mmHg/i)).toBeTruthy();
  });
});
