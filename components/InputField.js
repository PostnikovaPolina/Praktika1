import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function InputField({ placeholder, secureTextEntry, error }) {
  return (
    <View style={[styles.wrap, error && { borderColor: COLORS.error }]}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={COLORS.textInactive}
        secureTextEntry={secureTextEntry}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    height: 48,
    justifyContent: 'center',
    marginBottom: 12,
  },
  input: { fontSize: 15, color: COLORS.textPrimary },
});