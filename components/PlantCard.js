import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';
import StatusBadge from './StatusBadge';

export default function PlantCard({ plant, onPress }) {
  // Если photo — это ссылка (строка), оборачиваем в { uri }, если require() из assets — передаем как есть
  const imageSource =
    typeof plant.photo === 'string'
      ? { uri: plant.photo }
      : plant.photo || require('../assets/monstera.jpg');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={imageSource} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{plant.name}</Text>
        <Text style={styles.room}>{plant.room}</Text>
        <StatusBadge text={plant.status} type={plant.statusType} />
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  image: { width: 64, height: 64, borderRadius: 12 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '600', color: COLORS.textPrimary },
  room: { fontSize: 12, color: COLORS.textSecondary, marginBottom: 4 },
  arrow: { fontSize: 24, color: COLORS.textInactive },
});
