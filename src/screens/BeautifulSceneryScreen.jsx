import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function BeautifulSceneryScreen() {
  const [scene, setScene] = useState(require('../../assets/scene1.jpg'));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🌅 Beautiful Scenery</Text>

      <Image source={scene} style={styles.mainImage} resizeMode="cover" />

      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={() => setScene(require('../../assets/scene1.jpg'))}>
          <Image source={require('../../assets/scene1_thumb.jpg')} style={styles.thumb} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScene(require('../../assets/scene2.jpg'))}>
          <Image source={require('../../assets/scene2_thumb.jpg')} style={styles.thumb} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScene(require('../../assets/scene3.jpg'))}>
          <Image source={require('../../assets/scene3_thumb.jpg')} style={styles.thumb} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScene(require('../../assets/scene4.jpg'))}>
          <Image source={require('../../assets/scene4_thumb.jpg')} style={styles.thumb} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0D47A1',
    marginBottom: 20,
  },
  mainImage: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#90CAF9',
    marginBottom: 25,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  thumb: {
    width: 70,
    height: 70,
    marginHorizontal: 6,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#42A5F5',
  },
});
