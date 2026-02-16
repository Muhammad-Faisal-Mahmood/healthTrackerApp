if (typeof ArrayBuffer !== "undefined") {
  global.structuredClone = (val) => JSON.parse(JSON.stringify(val));
}

global.__ExpoImportMetaRegistry = {};
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual("@react-navigation/native"),
  useNavigation: () => ({ navigate: jest.fn() }),
}));
