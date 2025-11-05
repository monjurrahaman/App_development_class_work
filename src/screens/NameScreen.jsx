import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function NameScreen() {
  const [name, setName] = useState('');
  const [info, setInfo] = useState(null);

  const analyzeName = () => {
    if (!name.trim()) return;
    const parts = name.trim().split(' ');
    const firstName = parts[0];
    const lastName = parts.slice(1).join(' ') || '';
    const length = name.replace(/\s+/g, '').length;
    const reversed = name.split('').reverse().join('');
    setInfo({ firstName, lastName, length, reversed });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Name Analyzer</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your full name"
        value={name}
        onChangeText={setName}
      />
      <CustomButton title="Analyze" onPress={analyzeName} color="#5856D6" />
      {info && (
        <View style={styles.resultContainer}>
          <Text style={styles.result}>Full Name Length: {info.length}</Text>
          <Text style={styles.result}>First Name: {info.firstName}</Text>
          <Text style={styles.result}>Last Name: {info.lastName || '(none)'}</Text>
          <Text style={styles.result}>Reversed: {info.reversed}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#E7F5FE',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '85%',
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  resultContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  result: {
    fontSize: 18,
    marginVertical: 4,
    color: '#333',
  },
});
