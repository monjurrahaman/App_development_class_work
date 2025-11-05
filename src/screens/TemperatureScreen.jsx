import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function TemperatureScreen() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const toFahrenheit = () => {
    if (!celsius) return;
    const f = (parseFloat(celsius) * 9) / 5 + 32;
    setFahrenheit(f.toFixed(2));
  };

  const toCelsius = () => {
    if (!fahrenheit) return;
    const c = ((parseFloat(fahrenheit) - 32) * 5) / 9;
    setCelsius(c.toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Temperature Converter</Text>
      <TextInput
        style={styles.input}
        placeholder="Celsius"
        keyboardType="numeric"
        value={celsius}
        onChangeText={setCelsius}
      />
      <CustomButton title="Convert to °F" onPress={toFahrenheit} />
      <TextInput
        style={styles.input}
        placeholder="Fahrenheit"
        keyboardType="numeric"
        value={fahrenheit}
        onChangeText={setFahrenheit}
      />
      <CustomButton title="Convert to °C" onPress={toCelsius} color="#FF3B30" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#FEF5E7',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    marginTop: 20,
    width: '80%',
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
});
