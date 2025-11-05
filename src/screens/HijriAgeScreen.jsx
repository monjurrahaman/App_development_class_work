import React, { useState } from "react";
import { View, Text, Button, StyleSheet, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function HijriAgeScreen() {
  const [birthDate, setBirthDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [result, setResult] = useState("");

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || birthDate;
    setShowPicker(Platform.OS === "ios");
    setBirthDate(currentDate);
    calculateHijriAge(currentDate);
  };

  const calculateHijriAge = (dob) => {
    const today = new Date();
    const diffDays = Math.floor((today - dob) / (1000 * 60 * 60 * 24));
    const hijriYears = diffDays / 354.37;
    setResult(`${hijriYears.toFixed(2)} Hijri years old`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🕌 Hijri Age Calculator</Text>
      <Button title="Select Birth Date" onPress={() => setShowPicker(true)} />

      {showPicker && (
        <DateTimePicker
          value={birthDate}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}

      {result ? <Text style={styles.result}>{result}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#FFF3E0" },
  title: { fontSize: 26, fontWeight: "bold", color: "#E65100", marginBottom: 20 },
  result: { fontSize: 20, marginTop: 20, color: "#BF360C" },
});
