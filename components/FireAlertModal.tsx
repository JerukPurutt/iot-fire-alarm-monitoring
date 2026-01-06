import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

interface Props {
  visible: boolean;
  room: string;
  onClose: () => void;
}

export default function FireAlertModal({
  visible,
  room,
  onClose,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <View style={styles.modal}>
          <MaterialCommunityIcons
            name="fire-alert"
            size={48}
            color={Colors.red}
          />

          <Text style={styles.title}>ALARM KEBAKARAN</Text>
          <Text style={styles.subtitle}>
            Terdeteksi asap tinggi di {room}
          </Text>

          <Pressable style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Mengerti</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modal: {
    width: '80%',
    backgroundColor: '#1a1a1a',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.red,
  },

  title: {
    color: Colors.red,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 12,
  },

  subtitle: {
    color: Colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 22,
  },

  button: {
    backgroundColor: Colors.red,
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
