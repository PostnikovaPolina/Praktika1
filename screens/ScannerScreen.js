import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ImageBackground, ScrollView, SafeAreaView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { usePlants } from '../store/PlantContext';

export default function ScannerScreen({ navigation }) {
  const { plants } = usePlants();
  const [activeRoom, setActiveRoom] = useState('Гостиная');

  const countInRoom = (room) => plants.filter((p) => p.room === room).length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Заголовок со стрелкой назад */}
        <TouchableOpacity style={styles.backRow} onPress={() => navigation.navigate('Растения')}>
          <Ionicons name="chevron-back" size={22} color={COLORS.textPrimary} />
          <Text style={styles.headerTitle}>Карта и сканер</Text>
        </TouchableOpacity>

        <Text style={styles.subTitle}>Что за растение?</Text>
        <Text style={styles.desc}>
          Поместите лист в рамку, чтобы найти растение в коллекции.
        </Text>

        {/* Фото листа с белой рамкой и голубой точкой */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() =>
            Alert.alert('Растение найдено 🌿', 'Монстера — Гостиная (Пора полить)')
          }
        >
           <ImageBackground
  source={require('C:/Users/Студент/Desktop/постникова/my-app/assets/scanner.jpg')}
  style={styles.scannerImage}
  imageStyle={{ borderRadius: 20 }}
        >
            <View style={styles.frame}>
              <View style={styles.centerDot} />
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* Схема комнат дома (как на макете 06) */}
         <Text style={styles.subTitle}>Карта дома</Text>
      <View style={styles.floorPlan}>
        <View style={styles.planRow}>
          <TouchableOpacity
            style={[styles.roomBox, activeRoom === 'Гостиная' && styles.roomActive]}
            onPress={() => setActiveRoom('Гостиная')}
          >
            <Text style={styles.roomTitle}>Гостиная</Text>
            <Image
              source={require('../assets/gostinaya.jpeg')}
              style={{ width: '100%', height: 65, borderRadius: 10, marginVertical: 6 }}
            />
            <View style={styles.countCircle}>
              <Text style={styles.countText}>{countInRoom('Гостиная')}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roomBox, activeRoom === 'Спальня' && styles.roomActive]}
            onPress={() => setActiveRoom('Спальня')}
          >
            <Text style={styles.roomTitle}>Спальня</Text>
            <Image
              source={require('../assets/spalinya.jpg')}
              style={{ width: '100%', height: 65, borderRadius: 10, marginVertical: 6 }}
            />
            <View style={styles.countCircle}>
              <Text style={styles.countText}>{countInRoom('Спальня')}</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.planRow}>
          <TouchableOpacity
            style={[styles.roomBox, activeRoom === 'Кабинет' && styles.roomActive]}
            onPress={() => setActiveRoom('Кабинет')}
          >
            <Text style={styles.roomTitle}>Кабинет</Text>
            <Image
              source={require('../assets/kabinet3.jpg')}
              style={{ width: '100%', height: 65, borderRadius: 10, marginVertical: 6 }}
            />
            <View style={styles.countCircle}>
              <Text style={styles.countText}>{countInRoom('Кабинет')}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roomBox, activeRoom === 'Кухня' && styles.roomActive]}
            onPress={() => setActiveRoom('Кухня')}
          >
            <Text style={styles.roomTitle}>Кухня</Text>
            <Image
              source={require('../assets/kuhnya.jpg')}
              style={{ width: '100%', height: 65, borderRadius: 10, marginVertical: 6 }}
            />
            <View style={styles.countCircle}>
              <Text style={styles.countText}>{countInRoom('Кухня')}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 36 },
  backRow: { flexDirection:'row', alignItems: 'center', gap: 4, marginBottom: 14 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  subTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  desc: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 },
  scannerImage: {
    height: 230,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  frame: {
    width: 150,
    height: 150,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#38BDF8',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  floorPlan: {
    backgroundColor: '#E5EFEA',
    borderRadius: 20,
    padding: 12,
    gap: 10,
    marginTop: 8,
  },
  planRow: { flexDirection: 'row', gap: 10 },
 roomBox: {
  flex: 1,
  backgroundColor: '#E8F0EC', // оставь свой цвет, который там был
  borderRadius: 16,
  padding: 12,
  minHeight: 155,
  justifyContent: 'space-between',
},
  roomActive: {
    borderColor: COLORS.accent,
    borderWidth: 2,
    backgroundColor: '#FFFFFF',
  },
  roomTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  countCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
  countText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});