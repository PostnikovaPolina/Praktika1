import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { usePlants } from '../store/PlantContext';

export default function DetailScreen({ route, navigation }) {
  const { plants, updatePlant, deletePlant } = usePlants();
  const initialPlant = route.params?.plant;
  const plant = plants.find((p) => p.id === initialPlant?.id) || initialPlant;

  if (!plant) return null;

  const updateStatus = (newStatus) => {
    const statusType = newStatus === 'Полито' ? 'success' : 'info';
    updatePlant(plant.id, {
      status: newStatus,
      statusType,
      lastWatering: 'Только что',
    });
  };

  const handleDelete = () => {
    Alert.alert('Удалить растение?', `${plant.name} будет удалено из коллекции.`, [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Удалить',
        style: 'destructive',
        onPress: () => {
          deletePlant(plant.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Кнопка назад как в Figma */}
        <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={COLORS.textPrimary} />
          <Text style={styles.backText}>Растение</Text>
        </TouchableOpacity>

        {/* Большое фото */}
        <Image
  source={
    typeof plant.photo === 'string'
      ? { uri: plant.photo }
      : plant.photo || require('../assets/monstera.jpg')
  }
  style={styles.heroPhoto}
/>

        {/* Заголовок и статус */}
        <View style={styles.titleRow}>
          <View>
            <Text style={styles.name}>{plant.name}</Text>
            <Text style={styles.room}>{plant.room}</Text>
          </View>
          <View style={styles.statusPill}>
            <Text style={styles.statusText}>{plant.status}</Text>
          </View>
        </View>

        {/* Карточка частоты полива */}
        <View style={styles.freqCard}>
          <View style={styles.freqIcon}>
            <Ionicons name="water" size={20} color={COLORS.info} />
          </View>
          <View>
            <Text style={styles.freqLabel}>Полив</Text>
            <Text style={styles.freqValue}>Раз в {plant.frequency}</Text>
          </View>
        </View>

        {/* История ухода */}
        <Text style={styles.sectionTitle}>История ухода</Text>
        <View style={styles.historyCard}>
          <View style={styles.historyRow}>
            <View style={styles.historyLeft}>
              <Ionicons name="water-outline" size={18} color={COLORS.info} />
              <Text style={styles.historyName}>Полив</Text>
            </View>
            <Text style={styles.historyDate}>{plant.lastWatered}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.historyRow}>
            <View style={styles.historyLeft}>
              <Ionicons name="rainy-outline" size={18} color={COLORS.accent} />
              <Text style={styles.historyName}>Опрыскивание</Text>
            </View>
            <Text style={styles.historyDate}>14 июня</Text>
          </View>
        </View>

        {/* Две основные кнопки: Полить и Опрыскать */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => updateStatus('Полито')}
          >
            <Text style={styles.primaryBtnText}>Полить</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => updateStatus('Опрыскать')}
          >
            <Text style={styles.secondaryBtnText}>Опрыскать</Text>
          </TouchableOpacity>
        </View>

        {/* Нижняя строка: Изменить / Удалить */}
        <View style={styles.bottomActions}>
          <TouchableOpacity onPress={() => navigation.navigate('Добавить')}>
            <Text style={styles.editText}>Изменить</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete}>
            <Text style={styles.deleteText}>Удалить</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 36 },
  backRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 14 },
  backText: { fontSize: 17, fontWeight: '600', color: COLORS.textPrimary },
  heroPhoto: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginBottom: 16,
    backgroundColor: '#E2E8F0',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  name: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary },
  room: { fontSize: 14, color: COLORS.textSecondary, marginTop: 2 },
  statusPill: {
    backgroundColor: '#FEF3C7',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 100,
  },
  statusText: { fontSize: 12, fontWeight: '600', color: COLORS.warning },
  freqCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  freqIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  freqLabel: { fontSize: 12, color: COLORS.textSecondary },
  freqValue: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 10 },
  historyCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  historyLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  historyName: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  historyDate: { fontSize: 13, color: COLORS.textSecondary },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 6 },
  actionRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  primaryBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  secondaryBtn: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: { color: COLORS.textPrimary, fontSize: 15, fontWeight: '600' },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
  editText: { fontSize: 14, fontWeight: '600', color: COLORS.textSecondary },
  deleteText: { fontSize: 14, fontWeight: '600', color: COLORS.error },
});