// RoomCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

export default function RoomCard({ name, status }: any) {
  const borderColor =
    status === 'fire' ? Colors.red :
    status === 'warning' ? Colors.yellow :
    Colors.green;

  const bgColor =
    status === 'fire' ? '#2A0E0E' :
    status === 'warning' ? '#2A240E' :
    '#0E2A17';

  return (
    <View style={[styles.card, { borderColor, backgroundColor: bgColor }]}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.text}>Temp: 23.12°C</Text>
      <Text style={styles.text}>Smoke: 45%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
     marginBottom: 12, // ⬅️ INI KUNCI NYA
  },
  name: {
    color: Colors.textPrimary,
    fontWeight: '600',
    marginBottom: 6,
  },
  text: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
});
