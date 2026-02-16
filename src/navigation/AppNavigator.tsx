import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";

import LoginScreen from "../screens/LoginScreen";
import DashboardScreen from "../screens/DashboardScreen";
import AddEntryScreen from "../screens/AddEntryScreen";
import HistoryScreen from "../screens/HistoryScreen";
import JsonApiScreen from "../screens/JsonApiScreen";
import { setUser } from "../store/authSlice";
import { loadUser } from "../services/storage";

export type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;
  AddEntry: undefined;
  History: undefined;
  JsonApi: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const isAuthenticated = useSelector(
    (state: RootState) => !!state.auth.isAuthenticated, // The !! double-bang forces boolean
  );

  const dispatch = useDispatch();

  useEffect(() => {
    const init = async () => {
      const user = await loadUser();
      if (user) {
        dispatch(setUser(user));
      }
    };
    init();
  }, [dispatch]);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isAuthenticated ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Dashboard"
              component={DashboardScreen}
              options={{ title: "Health Dashboard" }}
            />
            <Stack.Screen
              name="AddEntry"
              component={AddEntryScreen}
              options={{ title: "Add Health Entry" }}
            />
            <Stack.Screen
              name="History"
              component={HistoryScreen}
              options={{ title: "Health History" }}
            />
            <Stack.Screen
              name="JsonApi"
              component={JsonApiScreen}
              options={{ title: "Mock Api" }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
