import React from 'react';
import {Pressable, Text, StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';

export function GButton({label, onPress}) {
  const [fontsLoaded] = useFonts({
    Antiqua: require('../assets/fonts/UncialAntiqua-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null; // o un loading
  }

  return (
    <Pressable
      style={styles.button}
      onPress={onPress}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#B1D943',
    padding: 40,
    borderRadius: 50,
    alignItems: 'center',
  },
  text: {
    color: '#000000ff',
    fontWeight: 'bold',
    fontFamily: 'Antiqua',
  },
});
