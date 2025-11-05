import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function DateInputScreen() {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [formattedDate, setFormattedDate] = useState('');
  const [longFormattedDate, setLongFormattedDate] = useState('');

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios');
    setDate(currentDate);
    formatDate(currentDate);
  };

  const formatDate = (date) => {
    const simple = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
    const longFormat = date.toLocaleString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    setFormattedDate(simple);
    setLongFormattedDate(longFormat);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📅 Date Input & Formatter</Text>

      <Button title="Select Date" onPress={() => setShowPicker(true)} />

      {showPicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}

      {formattedDate ? (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>📆 Simple Format: {formattedDate}</Text>
          <Text style={styles.resultText}>🕓 Detailed Format:</Text>
          <Text style={styles.longText}>{longFormattedDate}</Text>
        </View>
      ) : (
        <Text style={styles.placeholder}>Select a date to format it!</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8E1',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 20,
  },
  resultBox: {
    marginTop: 30,
    backgroundColor: '#FFE0B2',
    padding: 15,
    borderRadius: 10,
    width: '100%',
  },
  resultText: {
    fontSize: 18,
    color: '#E65100',
    fontWeight: '600',
    marginBottom: 8,
  },
  longText: {
    fontSize: 16,
    color: '#BF360C',
  },
  placeholder: {
    marginTop: 25,
    fontSize: 16,
    color: '#757575',
  },
});
