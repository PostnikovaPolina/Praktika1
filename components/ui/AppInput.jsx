import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  icon,
  isPassword = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  ...restProps
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [secureText, setSecureText] = useState(isPassword);

  const primaryColor = COLORS.PRIMARY || COLORS.primary || '#1B4332';
  const errorColor = COLORS.ERROR || COLORS.error || '#DC2626';

  const getBorderColor = () => {
    if (error) return errorColor;
    if (isFocused) return primaryColor;
    return '#D1D5DB';
  };

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View
        style={[
          styles.inputContainer,
          {
            borderColor: getBorderColor(),
            alignItems: multiline ? 'flex-start' : 'center',
          },
        ]}
      >
        {icon && <View style={[styles.leftIcon, multiline && { marginTop: 12 }]}>{icon}</View>}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secureText}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={multiline ? numberOfLines : 1}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={[
            styles.input,
            multiline && { minHeight: numberOfLines * 22, textAlignVertical: 'top', paddingTop: 10 },
          ]}
          {...restProps}
        />

        {isPassword && (
          <TouchableOpacity onPress={() => setSecureText(!secureText)} style={styles.eyeButton}>
            <Ionicons
              name={secureText ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#6B7280"
            />
          </TouchableOpacity>
        )}
      </View>

      {!!error && <Text style={[styles.errorText, { color: errorColor }]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: '#1F2937', marginBottom: 6 },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.SURFACE || COLORS.card || '#FFFFFF',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  leftIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 15, color: '#111827', paddingVertical: 11 },
  eyeButton: { paddingLeft: 8, paddingVertical: 10 },
  errorText: { fontSize: 12, marginTop: 4 },
});
