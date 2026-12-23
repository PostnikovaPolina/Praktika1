import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const getStatusConfig = (status) => {
  switch (status) {
    case 'pending':
      return { label: 'Ожидает', color: '#B45309', backgroundColor: '#FEF3C7' };
    case 'in_progress':
      return { label: 'В процессе', color: '#1D4ED8', backgroundColor: '#DBEAFE' };
    case 'completed':
      return { label: 'Выполнено', color: '#15803D', backgroundColor: '#DCFCE7' };
    case 'cancelled':
      return { label: 'Отменено', color: '#B91C1C', backgroundColor: '#FEE2E2' };
    default:
      return { label: status || 'Неизвестно', color: '#374151', backgroundColor: '#F3F4F6' };
  }
};

export default function StatusBadge({ status }) {
  const config = getStatusConfig(status);

  return (
    <View style={[styles.badge, { backgroundColor: config.backgroundColor }]}>
      <Text style={[styles.text, { color: config.color }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', borderRadius: 100, paddingVertical: 4, paddingHorizontal: 10 },
  text: { fontSize: 11, fontWeight: '700' },
});
