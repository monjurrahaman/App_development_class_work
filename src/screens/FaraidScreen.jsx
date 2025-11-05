import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Keyboard, TouchableWithoutFeedback } from 'react-native';

export default function FaraidScreen() {
  const [totalWealth, setTotalWealth] = useState('');
  const [sons, setSons] = useState('');
  const [daughters, setDaughters] = useState('');
  const [includeParents, setIncludeParents] = useState(false);
  const [result, setResult] = useState(null);

  const calculateFaraid = () => {
    const total = parseFloat(totalWealth);
    const numSons = parseInt(sons);
    const numDaughters = parseInt(daughters);

    if (!total || (numSons === 0 && numDaughters === 0)) {
      setResult('Please enter total wealth and at least one child.');
      return;
    }

    let fatherShare = 0;
    let motherShare = 0;
    let childrenPortion = total;

    // If parents are included, they take 1/6 each
    if (includeParents) {
      fatherShare = total / 6;
      motherShare = total / 6;
      childrenPortion = total - (fatherShare + motherShare);
    }

    const totalShares = numSons * 2 + numDaughters;
    const sharePerUnit = childrenPortion / totalShares;

    const sonShare = sharePerUnit * 2;
    const daughterShare = sharePerUnit;

    setResult({
      totalWealth: total,
      fatherShare,
      motherShare,
      sonShare,
      daughterShare,
      childrenPortion,
    });
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>⚖️ Islamic Inheritance (Fara’id)</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter total wealth (BDT)"
          keyboardType="numeric"
          value={totalWealth}
          onChangeText={setTotalWealth}
        />
        <TextInput
          style={styles.input}
          placeholder="Number of sons"
          keyboardType="numeric"
          value={sons}
          onChangeText={setSons}
        />
        <TextInput
          style={styles.input}
          placeholder="Number of daughters"
          keyboardType="numeric"
          value={daughters}
          onChangeText={setDaughters}
        />

        <TouchableOpacity
          style={[styles.checkboxContainer, includeParents && { backgroundColor: '#D1C4E9' }]}
          onPress={() => setIncludeParents(!includeParents)}
        >
          <Text style={styles.checkboxText}>
            {includeParents ? '☑ Include Father and Mother (1/6 each)' : '☐ Include Father and Mother (1/6 each)'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={calculateFaraid}>
          <Text style={styles.buttonText}>Calculate</Text>
        </TouchableOpacity>

        {result && (
          <View style={styles.resultBox}>
            {typeof result === 'string' ? (
              <Text style={styles.error}>{result}</Text>
            ) : (
              <>
                <Text style={styles.resultTitle}>Distribution Results:</Text>
                <Text style={styles.resultText}>💰 Total Wealth: BDT {result.totalWealth.toFixed(2)}</Text>
                {includeParents && (
                  <>
                    <Text style={styles.resultText}>👨 Father’s Share (1/6): BDT {result.fatherShare.toFixed(2)}</Text>
                    <Text style={styles.resultText}>👩 Mother’s Share (1/6): BDT {result.motherShare.toFixed(2)}</Text>
                  </>
                )}
                <Text style={styles.resultText}>👦 Each Son Receives: BDT {result.sonShare.toFixed(2)}</Text>
                <Text style={styles.resultText}>👧 Each Daughter Receives: BDT {result.daughterShare.toFixed(2)}</Text>
              </>
            )}
          </View>
        )}
      </ScrollView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#EDE7F6',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#4A148C',
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D1C4E9',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  checkboxContainer: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#B39DDB',
  },
  checkboxText: {
    fontSize: 16,
    color: '#4A148C',
  },
  button: {
    backgroundColor: '#6A1B9A',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultBox: {
    marginTop: 25,
    backgroundColor: '#D1C4E9',
    borderRadius: 10,
    padding: 15,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#311B92',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 16,
    marginBottom: 6,
    color: '#311B92',
  },
  error: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
  },
});
