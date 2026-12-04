import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  useColorScheme,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { generateStudySet } from '../../lib/openai';
import { useAppStore } from '../../store/useAppStore';
import { Colors } from '../../constants/Colors';
import * as Haptics from 'expo-haptics';

export default function NotesScreen() {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];
  const router = useRouter();
  const { activeChapterId, setLessons, lessons } = useAppStore();

  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!notes.trim()) {
      Alert.alert('Leeg', 'Plak of typ eerst je notities.');
      return;
    }
    if (!activeChapterId) {
      Alert.alert('Geen hoofdstuk', 'Selecteer eerst een hoofdstuk via het menu.');
      return;
    }

    setLoading(true);
    try {
      const result = await generateStudySet(notes);

      const newLessons = (result.lessons || []).map((l: any, idx: number) => ({
        id: `lesson_${Date.now()}_${idx}`,
        chapter_id: activeChapterId,
        title: l.title || `Les ${idx + 1}`,
        order_index: idx,
        questions: l.questions || [],
        completed: false,
      }));

      setLessons([...lessons, ...newLessons]);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        'Gelukt! 🎉',
        `${newLessons.length} bolletjes aangemaakt.`,
        [{ text: 'Oké', onPress: () => router.back() }]
      );
    } catch (err: any) {
      console.error(err);
      Alert.alert(
        'Fout',
        'Kon geen study set genereren. Check je OpenAI API key of internetverbinding.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Pressable onPress={() => router.back()}>
          <Text style={{ fontSize: 18, color: colors.primary }}>← Terug</Text>
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>
          Notities → Leerpad
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Plak hier je samenvatting, aantekeningen of tekst. De AI maakt er
          automatisch bolletjes met vragen van.
        </Text>

        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
          multiline
          placeholder="Plak of typ hier je notities..."
          placeholderTextColor={colors.textSecondary}
          value={notes}
          onChangeText={setNotes}
          textAlignVertical="top"
        />

        <Pressable
          onPress={handleGenerate}
          disabled={loading}
          style={[
            styles.btn,
            { backgroundColor: loading ? colors.border : colors.primary },
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>✨ Genereer Study Set</Text>
          )}
        </Pressable>
      </ScrollView>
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
    height: 280,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
  },
  btn: {
    marginTop: 20,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
