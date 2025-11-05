import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard, TouchableWithoutFeedback } from 'react-native';

export default function LoanCalculatorScreen() {
  const [principal, setPrincipal] = useState('');
  const [interest, setInterest] = useState('');
  const [years, setYears] = useState('');
  const [monthlyPayment, setMonthlyPayment] = useState(null);

  const calculateLoan = () => {
    const P = parseFloat(principal);
    const I = parseFloat(interest);
    const L = parseFloat(years);

    if (!P || !I || !L) {
      setMonthlyPayment('Please enter all fields');
      return;
    }

    const J = I / (12 * 100);
    const N = L * 12;
    const M = P * (J / (1 - Math.pow(1 + J, -N)));
    setMonthlyPayment(M.toFixed(2));
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.title}>💰 Loan Calculator</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter Principal (e.g. 100000)"
          keyboardType="numeric"
          value={principal}
          onChangeText={setPrincipal}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter Interest Rate (%)"
          keyboardType="numeric"
          value={interest}
          onChangeText={setInterest}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter Loan Period (Years)"
          keyboardType="numeric"
          value={years}
          onChangeText={setYears}
        />

        <TouchableOpacity style={styles.button} onPress={calculateLoan}>
          <Text style={styles.buttonText}>Calculate</Text>
        </TouchableOpacity>

        {monthlyPayment && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Monthly Payment:</Text>
            <Text style={styles.resultText}>
              {isNaN(monthlyPayment) ? monthlyPayment : `BDT ${monthlyPayment}`}
            </Text>
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1565C0',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#BBDEFB',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#1565C0',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 25,
    alignItems: 'center',
    backgroundColor: '#BBDEFB',
    padding: 15,
    borderRadius: 10,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0D47A1',
  },
  resultText: {
    fontSize: 20,
    marginTop: 8,
    color: '#1A237E',
    fontWeight: '600',
  },
});
