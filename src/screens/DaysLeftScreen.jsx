import React, { useState } from "react";
import { View, Text, Button, StyleSheet, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function DaysLeftScreen() {
  const [futureDate, setFutureDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [daysLeft, setDaysLeft] = useState("");

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || futureDate;
    setShowPicker(Platform.OS === "ios");
    setFutureDate(currentDate);
    calculateDaysLeft(currentDate);
  };

  const calculateDaysLeft = (target) => {
    const today = new Date();
    const diffTime = target - today;
    if (diffTime < 0) {
      setDaysLeft("That date has already passed!");
      return;
    }
    const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDaysLeft(`${days} days left until ${target.toDateString()}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⏳ Days Left Calculator</Text>
      <Button title="Select Future Date" onPress={() => setShowPicker(true)} />

      {showPicker && (
        <DateTimePicker
          value={futureDate}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}

      {daysLeft ? <Text style={styles.result}>{daysLeft}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#E3F2FD" },
  title: { fontSize: 26, fontWeight: "bold", color: "#1565C0", marginBottom: 20 },
  result: { fontSize: 18, marginTop: 20, color: "#0D47A1", textAlign: "center" },
});
