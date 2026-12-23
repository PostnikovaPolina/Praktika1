import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { usePlants } from '../store/PlantContext';

export default function DashboardScreen({ navigation }) {
  const { plants } = usePlants();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Все');

  const filteredPlants = plants.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.room.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'Все' || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getBadgeStyle = (status) => {
    if (status === 'Пора полить') return { bg: '#FEF3C7', text: COLORS.warning, icon: 'water' };
    if (status === 'Опрыскать') return { bg: '#DBEAFE', text: COLORS.info, icon: 'rainy' };
    return { bg: '#DCFCE7', text: COLORS.success, icon: 'checkmark-circle' };
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Верхняя шапка */}
        <View style={styles.topHeader}>
          <View>
            <View style={styles.brandRow}>
              <Ionicons name="leaf" size={14} color={COLORS.accent} />
              <Text style={styles.brandTag}>ЗЕЛЁНЫЙ ДОМ</Text>
            </View>
            <Text style={styles.headerTitle}>Мои растения</Text>
          </View>
          <TouchableOpacity
            style={styles.settingsBtn}
            onPress={() => navigation.replace('Login')}
          >
            <Ionicons name="settings-outline" size={22} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Тёмно-зелёный баннер */}
        <TouchableOpacity
          style={styles.heroCard}
          onPress={() => navigation.navigate('Календарь')}
          activeOpacity={0.9}
        >
          <View>
            <Text style={styles.heroDate}>СЕГОДНЯ • 18 ИЮНЯ</Text>
            <Text style={styles.heroTitle}>Дела по уходу</Text>
            <Text style={styles.heroSub}>Полив и опрыскивание</Text>
          </View>
          <View style={styles.heroArrow}>
            <Ionicons name="chevron-forward" size={18} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        {/* Поле поиска */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={COLORS.textInactive} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Найти растение"
            placeholderTextColor={COLORS.textInactive}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textInactive} />
            </TouchableOpacity>
          )}
        </View>

        {/* Чипсы-фильтры */}
        <View style={styles.chipsRow}>
          {[
            { label: `Все • ${plants.length}`, value: 'Все' },
            { label: 'Пора полить', value: 'Пора полить' },
            { label: 'Опрыскать', value: 'Опрыскать' },
          ].map((item) => {
            const active = filter === item.value;
            return (
              <TouchableOpacity
                key={item.value}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setFilter(item.value)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Заголовок коллекции */}
        <Text style={styles.sectionTitle}>Коллекция</Text>

        {/* Карточки растений */}
        {filteredPlants.map((plant) => {
          const badge = getBadgeStyle(plant.status);
          return (
            <TouchableOpacity
              key={plant.id}
              style={styles.card}
              onPress={() => navigation.navigate('Детали', { plant })}
              activeOpacity={0.85}
            >
              <Image
  source={
    typeof plant.photo === 'string'
      ? { uri: plant.photo }
      : plant.photo || require('../assets/monstera.jpg')
  }
  style={styles.cardImage}
/>
              <View style={styles.cardContent}>
                <Text style={styles.cardName}>{plant.name}</Text>
                <Text style={styles.cardRoom}>{plant.room}</Text>
                <View style={[styles.badge, { backgroundColor: badge.bg }]}>
                  <Ionicons name={badge.icon} size={13} color={badge.text} />
                  <Text style={[styles.badgeText, { color: badge.text }]}>
                    {plant.status}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textInactive} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Зелёная плавающая кнопка + справа внизу */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Добавить')}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 36, paddingBottom: 90 },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 },
  brandTag: { fontSize: 11, fontWeight: '700', color: COLORS.accent, letterSpacing: 0.8 },
  headerTitle: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  heroDate: { fontSize: 11, color: 'rgba(255,255,255,0.75)', fontWeight: '600', marginBottom: 4 },
  heroTitle: { fontSize: 20, fontWeight: '700', color: '#FFFFFF', marginBottom: 2 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)' },
  heroArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 12,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.textPrimary },
  chipsRow: { flexDirection: 'row', gap: 8, marginBottom: 18 },
  chip: {
    backgroundColor: COLORS.card,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 100,
  },
  chipActive: { backgroundColor: COLORS.accent },
  chipText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500' },
  chipTextActive: { color: '#FFFFFF', fontWeight: '600' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 12,
  },
  cardImage: { width: 64, height: 64, borderRadius: 12, backgroundColor: '#E2E8F0' },
  cardContent: { flex: 1 },
  cardName: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  cardRoom: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 6 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  badgeText: { fontSize: 12, fontWeight: '600' },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 18,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});