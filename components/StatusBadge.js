import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function StatusBadge({ text, type }) {
  const colorMap = {
    warning: { bg: '#FEF3C7', text: COLORS.warning },
    info: { bg: '#DBEAFE', text: COLORS.info },
    success: { bg: '#DCFCE7', text: COLORS.success },
  };
  const c = colorMap[type] || colorMap.info;

  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={[styles.text, { color: c.text }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  text: { fontSize: 12, fontWeight: '500' },
});