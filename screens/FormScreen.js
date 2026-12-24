import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { usePlants } from '../store/PlantContext';

const ROOMS = ['Гостиная', 'Спальня', 'Кабинет', 'Кухня'];
const SAMPLE_PHOTO = require('../assets/monstera.jpg');

export default function FormScreen({ navigation }) {
  const { addPlant } = usePlants();
  const [name, setName] = useState('');
  const [room, setRoom] = useState('Гостиная');
  const [frequency, setFrequency] = useState('7 дней');
  const [photoAdded, setPhotoAdded] = useState(false);

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Ошибка', 'Введите название растения');
      return;
    }

    const newPlant = {
      id: Date.now().toString(),
      name: name.trim(),
      room,
      status: 'Полито',
      statusType: 'success',
      schedule: `Раз в ${frequency}`,
      frequency,
      lastWatering: 'Сегодня',
      lastSpraying: 'Сегодня',
      nextWatering: `Через ${frequency}`,
      light: 'Рассеянный свет',
      humidity: '55%',
      note: 'Добавлено в коллекцию',
      photo: SAMPLE_PHOTO,
    };

    addPlant(newPlant);
    setName('');
    setPhotoAdded(false);
    navigation.navigate('Растения');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Верхняя кнопка назад как в макете 04 */}
        <TouchableOpacity
          style={styles.backRow}
          onPress={() => navigation.navigate('Растения')}
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.textPrimary} />
          <Text style={styles.backText}>Новое растение</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Добавьте растение</Text>

        {/* Название */}
        <Text style={styles.label}>Название</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Например, Монстера"
          placeholderTextColor={COLORS.textInactive}
        />

        {/* Выбор комнаты */}
        <Text style={styles.label}>Расположение</Text>
        <View style={styles.chipsRow}>
          {ROOMS.map((r) => (
            <TouchableOpacity
              key={r}
              style={[styles.chip, room === r && styles.chipActive]}
              onPress={() => setRoom(r)}
            >
              <Text style={[styles.chipText, room === r && styles.chipTextActive]}>
                {r}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Частота полива */}
        <Text style={styles.label}>Частота полива</Text>
        <View style={styles.chipsRow}>
          {['1 день', '3 дня', '7 дней', '14 дней'].map((freq) => (
            <TouchableOpacity
              key={freq}
              style={[styles.chip, frequency === freq && styles.chipActive]}
              onPress={() => setFrequency(freq)}
            >
              <Text
                style={[
                  styles.chipText,
                  frequency === freq && styles.chipTextActive,
                ]}
              >
                {freq}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Зона добавления фото */}
        <TouchableOpacity
          style={styles.photoBox}
          onPress={() => setPhotoAdded(true)}
        >
          {photoAdded ? (
            <View style={styles.previewRow}>
              <Image source={SAMPLE_PHOTO} style={styles.previewImg} />
              <Text style={styles.photoTitle}>Фотография прикреплена ✓</Text>
            </View>
          ) : (
            <>
              <View style={styles.photoTitleRow}>
                <Ionicons name="camera" size={20} color={COLORS.textPrimary} />
                <Text style={styles.photoTitle}>Добавить фото</Text>
              </View>
              <Text style={styles.photoSub}>JPG или PNG • до 10 МБ</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Кнопка сохранения */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Сохранить растение</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 36 },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 14,
  },
  backText: { fontSize: 17, fontWeight: '600', color: COLORS.textPrimary },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 50,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginBottom: 18,
  },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 },
  chip: {
    backgroundColor: COLORS.card,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 100,
  },
  chipActive: { backgroundColor: COLORS.accent },
  chipText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500' },
  chipTextActive: { color: '#FFFFFF', fontWeight: '600' },
  photoBox: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.accent,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  photoTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  photoTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  photoSub: { fontSize: 12, color: COLORS.textSecondary },
  previewRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  previewImg: { width: 48, height: 48, borderRadius: 10 },
  saveBtn: {
    backgroundColor: COLORS.primary,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});