import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { authWithSupabase } from '../api/plantsApi';
import { useAuthStore } from '../store/usePlantStore';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuthStore();

  const handleLogin = () => {
    const cleanEmail = email.trim() || 'student@plants.ru';

    if (email.trim() && !cleanEmail.includes('@')) {
      setError('Неверный адрес электронной почты');
      return;
    }
    if (password.length > 0 && password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      return;
    }

    setError('');
    
    // Сохраняем пользователя в локальное хранилище
    if (login) {
      login(cleanEmail);
    }

    // Отправляем регистрацию/вход в Supabase в фоне, не задерживая экран
    if (email.trim() && password.length >= 6) {
      authWithSupabase(cleanEmail, password, false).catch(() => {
        authWithSupabase(cleanEmail, password, true).catch(() => {});
      });
    }

    // Мгновенно открываем главный экран
    navigation.replace('Main', { email: cleanEmail });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Image
          source={require('../assets/pomoshnik.jpeg')}
          style={styles.heroImage}
        />
        <Text style={styles.title}>Помощник цветовода</Text>

        {/* Поле Email */}
        <Text style={styles.label}>Электронная почта</Text>
        <View style={[styles.inputBox, error ? styles.inputError : null]}>
          <Ionicons name="mail-outline" size={20} color={COLORS.textInactive} />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              setError('');
            }}
            placeholder="Введите вашу почту"
            placeholderTextColor={COLORS.textInactive}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {error ? <Ionicons name="alert-circle-outline" size={20} color={COLORS.error} /> : null}
        </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Поле Пароль */}
        <Text style={styles.label}>Пароль</Text>
        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={20} color={COLORS.textInactive} />
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={(t) => {
              setPassword(t);
              setError('');
            }}
            placeholder="Введите пароль"
            placeholderTextColor={COLORS.textInactive}
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} activeOpacity={0.7}>
          <Text style={styles.loginBtnText}>Войти</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, paddingTop: 40 },
  heroImage: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginBottom: 24,
    backgroundColor: '#E2E8F0',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 14,
    gap: 10,
  },
  inputError: {
    borderColor: COLORS.error,
    marginBottom: 4,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.error,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  loginBtn: {
    backgroundColor: COLORS.primary,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  loginBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
