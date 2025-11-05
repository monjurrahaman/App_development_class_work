import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { enableScreens } from "react-native-screens";

import HomeScreen from "./src/screens/HomeScreen";
import BMIScreen from "./src/screens/BMIScreen";
import TemperatureScreen from "./src/screens/TemperatureScreen";
import NameScreen from "./src/screens/NameScreen";
import LoanCalculatorScreen from "./src/screens/LoanCalculatorScreen";
import FaraidScreen from "./src/screens/FaraidScreen";
import DateInputScreen from "./src/screens/DateInputScreen";
import AgeCalculatorScreen from "./src/screens/AgeCalculatorScreen";
import HijriAgeScreen from "./src/screens/HijriAgeScreen";
import DaysLeftScreen from "./src/screens/DaysLeftScreen";

enableScreens();
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="BMI" component={BMIScreen} />
        <Stack.Screen name="Temperature" component={TemperatureScreen} />
        <Stack.Screen name="Name" component={NameScreen} />
        <Stack.Screen name="LoanCalculator" component={LoanCalculatorScreen} />
        <Stack.Screen name="Faraid" component={FaraidScreen} />
        <Stack.Screen name="DateInput" component={DateInputScreen} />
        <Stack.Screen name="AgeCalculator" component={AgeCalculatorScreen} />
        <Stack.Screen name="HijriAge" component={HijriAgeScreen} />
        <Stack.Screen name="DaysLeft" component={DaysLeftScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
