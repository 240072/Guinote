import React from 'react';
import { TextInput, StyleSheet, View} from 'react-native';

export default function RellenarFormulario({ value, onChangeText, placeholder }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
      />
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
    backgroundColor:'#B1D943'
  },
});
