import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  useColorScheme,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../store/useAppStore';
import { Colors } from '../../constants/Colors';

export default function AddSubjectScreen() {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];
  const router = useRouter();
  const { subjects, setSubjects, setActiveSubject } = useAppStore();
  const [name, setName] = useState('');

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Naam verplicht');
      return;
    }
    const newSubject = {
      id: `sub_${Date.now()}`,
      name: name.trim(),
      color: '#58CC02',
    };
    setSubjects([...subjects, newSubject]);
    setActiveSubject(newSubject.id);
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: colors.primary }}>← Terug</Text>
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Nieuw Vak</Text>
      </View>

      <View style={{ padding: 20 }}>
        <Text style={{ color: colors.text, marginBottom: 8 }}>Naam van het vak</Text>
        <TextInput
          style={[
            styles.input,
            { backgroundColor: colors.card, color: colors.text, borderColor: colors.border },
          ]}
          placeholder="Bijv. Wiskunde, Biologie, Geschiedenis"
          placeholderTextColor={colors.textSecondary}
          value={name}
          onChangeText={setName}
        />

        <Pressable
          onPress={handleSave}
          style={[styles.btn, { backgroundColor: colors.primary }]}
        >
          <Text style={styles.btnText}>Aanmaken</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingTop: 55,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  title: { fontSize: 18, fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },
  btn: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700' },
});
