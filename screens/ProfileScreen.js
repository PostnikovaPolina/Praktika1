import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { usePlantStore, useAuthStore } from '../store/usePlantStore';

export default function ProfileScreen({ navigation, route, user, userEmail }) {
  const { plants } = usePlantStore();
  const { logout } = useAuthStore();

  const emailToShow = user?.email || userEmail || route?.params?.email || 'student@plants.ru';

  const totalCount = plants.length;
  const wateredCount = plants.filter((p) => p.status === 'Полито').length;
  const needAttentionCount = totalCount - wateredCount;

  const handleLogout = () => {
    logout();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      })
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require('../assets/profile.jpg')}
        style={styles.avatarImage}
      />

      <Text style={styles.title}>Мой профиль</Text>
      <Text style={styles.email}>{emailToShow}</Text>

      <View style={styles.statsCard}>
        <Text style={styles.statsHeader}>Моя оранжерея</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{totalCount}</Text>
            <Text style={styles.statLabel}>Всего</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: '#15803D' }]}>{wateredCount}</Text>
            <Text style={styles.statLabel}>Полито</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: '#B45309' }]}>{needAttentionCount}</Text>
            <Text style={styles.statLabel}>Ждут ухода</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Выйти из аккаунта</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7F5',
    padding: 20,
  },
  avatarImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#1B4332',
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1B4332', marginBottom: 8 },
  email: { fontSize: 16, color: '#555', marginBottom: 24 },
  statsCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 28,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  statsHeader: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B4332',
    marginBottom: 14,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: '#E5E7EB',
  },
  logoutButton: {
    backgroundColor: '#9B2226',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
