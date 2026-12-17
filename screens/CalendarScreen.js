import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

const DAYS_HEADER = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const JUNE_DAYS = [
  null, null, null, null, null, null, 1,
  2, 3, 4, 5, 6, 7, 8,
  9, 10, 11, 12, 13, 14, 15,
  16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29,
  30, null, null, null, null, null, null,
];

const TASKS_BY_DAY = {
  11: [{ id: '1', text: 'Монстера — Полив выполнен', type: 'water' }],
  14: [{ id: '2', text: 'Фикус лирата — Опрыскивание', type: 'spray' }],
  18: [
    { id: '3', text: 'Монстера — Пора полить', type: 'water' },
    { id: '4', text: 'Фикус лирата — Опрыскать', type: 'spray' },
  ],
  21: [{ id: '5', text: 'Фикус лирата — Плановый полив', type: 'water' }],
  25: [{ id: '6', text: 'Сансевиерия — Проверка грунта', type: 'spray' }],
};

export default function CalendarScreen({ navigation }) {
  const [selectedDay, setSelectedDay] = useState(18);
  const dayTasks = TASKS_BY_DAY[selectedDay] || [];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.brandRow}>
          <Ionicons name="leaf" size={14} color={COLORS.accent} />
          <Text style={styles.brandTag}>ЗЕЛЁНЫЙ ДОМ</Text>
        </View>
        <Text style={styles.headerTitle}>Календарь ухода</Text>

        {/* Белая карточка календаря */}
        <View style={styles.calendarCard}>
          <View style={styles.monthRow}>
            <Text style={styles.monthTitle}>Июнь 2025</Text>
            <View style={styles.monthRight}>
              <View style={styles.monthBadge}>
                <Text style={styles.monthBadgeText}>Полив на месяц</Text>
              </View>
              <Ionicons name="chevron-back" size={18} color={COLORS.textSecondary} />
              <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
            </View>
          </View>

          {/* Дни недели */}
          <View style={styles.weekHeader}>
            {DAYS_HEADER.map((d) => (
              <Text key={d} style={styles.weekText}>{d}</Text>
            ))}
          </View>

          {/* Сетка 1–30 */}
          <View style={styles.grid}>
            {JUNE_DAYS.map((day, idx) => {
              if (!day) return <View key={idx} style={styles.cell} />;
              const active = day === selectedDay;
              const tasks = TASKS_BY_DAY[day];
              return (
                <TouchableOpacity
                  key={idx}
                  style={[styles.cell, active && styles.cellActive]}
                  onPress={() => setSelectedDay(day)}
                >
                  <Text style={[styles.cellText, active && styles.cellTextActive]}>
                    {day}
                  </Text>
                  {tasks && (
                    <View
                      style={[
                        styles.dot,
                        {
                          backgroundColor: active
                            ? '#FFFFFF'
                            : tasks[0].type === 'water'
                            ? COLORS.accent
                            : COLORS.info,
                        },
                      ]}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Легенда под календарём */}
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.accent }]} />
              <Text style={styles.legendText}>Полив</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.info }]} />
              <Text style={styles.legendText}>Опрыскивание</Text>
            </View>
          </View>
        </View>

        {/* Задачи выбранного дня */}
        <Text style={styles.dateHeading}>
          {selectedDay === 18 ? 'Среда, 18 июня' : `${selectedDay} июня`}
        </Text>

        {dayTasks.length > 0 ? (
          dayTasks.map((t) => (
            <View key={t.id} style={styles.taskCard}>
              <View
                style={[
                  styles.taskIcon,
                  { backgroundColor: t.type === 'water' ? '#DBEAFE' : '#E0F2FE' },
                ]}
              >
                <Ionicons
                  name={t.type === 'water' ? 'water' : 'rainy'}
                  size={18}
                  color={COLORS.info}
                />
              </View>
              <Text style={styles.taskText}>{t.text}</Text>
            </View>
          ))
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>На эту дату задач нет</Text>
          </View>
        )}
      </ScrollView>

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
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 },
  brandTag: { fontSize: 11, fontWeight: '700', color: COLORS.accent, letterSpacing: 0.8 },
  headerTitle: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 14 },
  calendarCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },
  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  monthTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  monthRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  monthBadge: {
    backgroundColor: '#DCFCE7',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 100,
    marginRight: 4,
  },
  monthBadgeText: { fontSize: 11, fontWeight: '600', color: COLORS.accent },
  weekHeader: { flexDirection: 'row', marginBottom: 6 },
  weekText: { flex: 1, textAlign: 'center', fontSize: 12, color: COLORS.textInactive },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    width: '14.28%',
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  cellActive: { backgroundColor: COLORS.accent },
  cellText: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  cellTextActive: { color: '#FFFFFF', fontWeight: '700' },
  dot: { width: 4, height: 4, borderRadius: 2, marginTop: 2 },
  legendRow: {
    flexDirection: 'row',
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 10,
    marginTop: 8,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 7, height: 7, borderRadius: 4 },
  legendText: { fontSize: 12, color: COLORS.textSecondary },
  dateHeading: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  taskCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  taskIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  taskText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  emptyCard: { backgroundColor: COLORS.card, borderRadius: 14, padding: 18, alignItems: 'center' },
  emptyText: { fontSize: 13, color: COLORS.textSecondary },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 18,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});