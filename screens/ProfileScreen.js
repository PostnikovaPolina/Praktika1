import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProfileScreen({ user, onLogout }) {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {user?.email ? user.email[0].toUpperCase() : 'П'}
        </Text>
      </View>

      <Text style={styles.title}>Мой профиль</Text>
      <Text style={styles.email}>{user?.email || 'Почта не указана'}</Text>

      <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <Text style={styles.logoutText}>Выйти из аккаунта</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F7F5', padding: 20 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#1B4332', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1B4332', marginBottom: 8 },
  email: { fontSize: 16, color: '#555', marginBottom: 30 },
  logoutButton: { backgroundColor: '#9B2226', paddingVertical: 14, paddingHorizontal: 28, borderRadius: 10 },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
