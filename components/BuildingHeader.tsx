// BuildingHeader.tsx
import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

export default function BuildingHeader() {
  return (
    <View style={styles.card}>
      <View>
        <MaterialCommunityIcons
                    name="domain"
                    size={18}
                    color={Colors.blue}
                  />
      </View>
      <View>
        <Text style={styles.title}>Gedung A Monitoring</Text>
        <Text style={styles.sub}>4 Floors Active</Text>
      </View>

      <View style={styles.alertBadge}>
        <MaterialCommunityIcons
                    name="alert"
                    size={18}
                    color={Colors.red}
                  />
        <Text style={styles.alertText}>1 Alerts</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '600',
  },
  sub: {
    color: Colors.textSecondary,
    marginTop: 4,
  },
  alertBadge: {
    backgroundColor: '#3A1414',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 999,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alertText: {
    marginLeft:10,
    color: Colors.red,
    fontWeight: '600',
  },
});
