import React, { useState } from "react";
import { View, Text, Button, StyleSheet, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function AgeCalculatorScreen() {
  const [birthDate, setBirthDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [result, setResult] = useState("");

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || birthDate;
    setShowPicker(Platform.OS === "ios");
    setBirthDate(currentDate);
    calculateAge(currentDate);
  };

  const calculateAge = (dob) => {
    const today = new Date();
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
      months -= 1;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    setResult(`${years} years ${months} months ${days} days`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎂 Age Calculator</Text>
      <Button title="Select Birth Date" onPress={() => setShowPicker(true)} />

      {showPicker && (
        <DateTimePicker
          value={birthDate}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}

      {result ? <Text style={styles.result}>Your age: {result}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#E8F5E9" },
  title: { fontSize: 26, fontWeight: "bold", color: "#2E7D32", marginBottom: 20 },
  result: { fontSize: 20, marginTop: 20, color: "#1B5E20" },
});
