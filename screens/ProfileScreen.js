import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { usePlantStore, useAuthStore } from '../store/usePlantStore';

export default function ProfileScreen({ navigation, route, user, userEmail }) {
  const { apiTips, isLoading, loadPlantsAndTips } = usePlantStore();
  const { logout } = useAuthStore();

  const emailToShow = user?.email || userEmail || route?.params?.email || 'student@plants.ru';

  useEffect(() => {
    if (apiTips.length === 0) {
      loadPlantsAndTips();
    }
  }, []);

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
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {emailToShow !== 'Почта не указана' ? emailToShow[0].toUpperCase() : 'П'}
        </Text>
      </View>

      <Text style={styles.title}>Мой профиль</Text>
      <Text style={styles.email}>{emailToShow}</Text>

      <View style={styles.apiBox}>
        <Text style={styles.apiHeader}>Советы ботаника (загружено с API):</Text>
        {isLoading ? (
          <ActivityIndicator size="small" color="#1B4332" />
        ) : (
          apiTips.slice(0, 2).map((tip) => (
            <View key={tip.id} style={styles.tipItem}>
              <Text style={styles.tipTitle}>• {tip.title}</Text>
              <Text style={styles.tipDesc} numberOfLines={2}>
                {tip.description}
              </Text>
            </View>
          ))
        )}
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
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1B4332',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1B4332', marginBottom: 8 },
  email: { fontSize: 16, color: '#555', marginBottom: 20 },
  apiBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 24,
    elevation: 2,
  },
  apiHeader: { fontSize: 14, fontWeight: '700', color: '#1B4332', marginBottom: 8 },
  tipItem: { marginBottom: 8 },
  tipTitle: { fontSize: 13, fontWeight: '600', color: '#1F2937' },
  tipDesc: { fontSize: 12, color: '#6B7280' },
  logoutButton: {
    backgroundColor: '#9B2226',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
