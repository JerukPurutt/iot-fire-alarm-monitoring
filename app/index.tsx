// DashboardScreen.tsx
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Colors } from '../theme/colors';
import BuildingHeader from '../components/BuildingHeader';
import FloorCard from '../components/FloorCard';

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container}>
      <BuildingHeader />

      <FloorCard
        floor="Lantai 4"
        status="fire"
        temp="90.9°C"
        smoke="80%"
        alerts={1}
        expanded
      />

      <FloorCard
        floor="Lantai 3"
        status="fire"
        temp="101.4°C"
        smoke="91%"
        alerts={1}
      />

      <FloorCard
        floor="Lantai 2"
        status="normal"
        temp="20.4°C"
        smoke="31%"
        alerts={0}
      />

      <FloorCard
        floor="Lantai 1"
        status="normal"
        temp="16.9°C"
        smoke="23%"
        alerts={0}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
    padding: 16,
  },
});
