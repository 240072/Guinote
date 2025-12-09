import React from 'react';
import {Pressable, Text, StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';

export function LabelFormulario({label}) {
  const [fontsLoaded] = useFonts({
    Antiqua: require('../assets/fonts/UncialAntiqua-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null; // o un loading
  }

  return (
   <View style={styles.container}>
    <Text style={styles.text}>{label}</Text>
   </View>  
  );
}

const styles = StyleSheet.create({
    container: { marginBottom: 16, width: '80%' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    backgroundColor:'#006C70'
  },
  text: {
    color: '#000000ff',
    fontWeight: 'bold',
    fontFamily: 'Antiqua',
  },
});