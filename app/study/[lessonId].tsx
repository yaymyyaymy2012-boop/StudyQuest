import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useColorScheme,
  Alert,
  TextInput,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '../../store/useAppStore';
import { Colors } from '../../constants/Colors';
import { isAnswerCorrect } from '../../lib/fuzzyMatch';
import * as Haptics from 'expo-haptics';

export default function StudyLessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const router = useRouter();
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];
  const { lessons, completeLesson, setLessons } = useAppStore();

  const lesson = lessons.find((l) => l.id === lessonId);
  const questions = lesson?.questions || [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [wrongQueue, setWrongQueue] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [perfect, setPerfect] = useState(true);

  if (!lesson) {
    return (
      <View style={styles.center}>
        <Text>Les niet gevonden</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: colors.primary }}>Terug</Text>
        </Pressable>
      </View>
    );
  }

  const current = questions[currentIndex];
  const progress = questions.length > 0 ? (currentIndex / questions.length) * 100 : 0;

  const handleExit = () => {
    Alert.alert(
      'Stoppen?',
      'Weet je zeker dat je wilt stoppen? Je voortgang in deze les gaat verloren.',
      [
        { text: 'Doorgaan', style: 'cancel' },
        { text: 'Stoppen', style: 'destructive', onPress: () => router.back() },
      ]
    );
  };

  const checkAnswer = () => {
    if (!current) return;

    let correct = false;

    if (current.type === 'multiple_choice') {
      correct = selected === current.correctIndex;
    } else if (current.type === 'type_answer') {
      correct = isAnswerCorrect(typedAnswer, current.answer);
    } else if (current.type === 'flashcard') {
      correct = true; // flashcards zijn altijd "goed" na omdraaien
    } else if (current.type === 'match') {
      correct = true; // vereenvoudigd voor deze versie
    }

    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setPerfect(false);
      setWrongQueue((q) => [...q, currentIndex]);
    }
  };

  const nextQuestion = () => {
    setShowResult(false);
    setSelected(null);
    setTypedAnswer('');

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else if (wrongQueue.length > 0) {
      // Herhaal foute vragen
      const nextWrong = wrongQueue[0];
      setWrongQueue((q) => q.slice(1));
      setCurrentIndex(nextWrong);
    } else {
      // Klaar!
      setFinished(true);
      completeLesson(lessonId!, perfect);

      // Markeer les als completed
      const updated = lessons.map((l) =>
        l.id === lessonId ? { ...l, completed: true } : l
      );
      setLessons(updated);
    }
  };

  if (finished) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ fontSize: 60 }}>🎉</Text>
        <Text style={[styles.finishTitle, { color: colors.text }]}>
          Bolletje voltooid!
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: 16, marginTop: 8 }}>
          +{perfect ? 25 : 15} XP   •   +{perfect ? 35 : 25} Coins
        </Text>
        {perfect && (
          <Text style={{ color: colors.gold, marginTop: 8, fontWeight: '700' }}>
            Perfect! +10 bonus coins ✨
          </Text>
        )}
        <Pressable
          onPress={() => router.back()}
          style={[styles.btn, { backgroundColor: colors.primary, marginTop: 30 }]}
        >
          <Text style={styles.btnText}>Verder</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.topBar}>
        <Pressable onPress={handleExit} style={styles.exitBtn}>
          <Text style={{ fontSize: 22, color: colors.text }}>✕</Text>
        </Pressable>
        <View style={[styles.progressBg, { backgroundColor: colors.border }]}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%`, backgroundColor: colors.primary },
            ]}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={[styles.qType, { color: colors.textSecondary }]}>
          {current?.type?.replace('_', ' ').toUpperCase()}
        </Text>

        {current?.type === 'multiple_choice' && (
          <>
            <Text style={[styles.question, { color: colors.text }]}>
              {current.question}
            </Text>
            {current.options.map((opt: string, i: number) => (
              <Pressable
                key={i}
                onPress={() => !showResult && setSelected(i)}
                style={[
                  styles.option,
                  {
                    backgroundColor:
                      showResult && i === current.correctIndex
                        ? colors.success
                        : showResult && selected === i && !isCorrect
                        ? colors.error
                        : selected === i
                        ? colors.secondary + '44'
                        : colors.card,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={{ color: colors.text }}>{opt}</Text>
              </Pressable>
            ))}
          </>
        )}

        {current?.type === 'type_answer' && (
          <>
            <Text style={[styles.question, { color: colors.text }]}>
              {current.question}
            </Text>
            <TextInput
              style={[
                styles.typeInput,
                {
                  backgroundColor: colors.card,
                  color: colors.text,
                  borderColor: showResult
                    ? isCorrect
                      ? colors.success
                      : colors.error
                    : colors.border,
                },
              ]}
              placeholder="Typ je antwoord..."
              placeholderTextColor={colors.textSecondary}
              value={typedAnswer}
              onChangeText={setTypedAnswer}
              editable={!showResult}
            />
            {showResult && !isCorrect && (
              <Text style={{ color: colors.error, marginTop: 8 }}>
                Juiste antwoord: {current.answer}
              </Text>
            )}
          </>
        )}

        {current?.type === 'flashcard' && (
          <Pressable
            onPress={() => setShowResult(true)}
            style={[styles.flashcard, { backgroundColor: colors.card }]}
          >
            <Text style={[styles.question, { color: colors.text, textAlign: 'center' }]}>
              {showResult ? current.back : current.front}
            </Text>
            <Text style={{ color: colors.textSecondary, marginTop: 20 }}>
              {showResult ? 'Tik om verder te gaan' : 'Tik om om te draaien'}
            </Text>
          </Pressable>
        )}

        {current?.type === 'match' && (
          <View>
            <Text style={[styles.question, { color: colors.text }]}>
              Koppel de begrippen
            </Text>
            {current.pairs?.map((p: any, i: number) => (
              <View key={i} style={styles.matchRow}>
                <Text style={{ color: colors.text, flex: 1 }}>{p.left}</Text>
                <Text style={{ color: colors.textSecondary }}>→</Text>
                <Text style={{ color: colors.text, flex: 1, textAlign: 'right' }}>
                  {p.right}
                </Text>
              </View>
            ))}
            <Text style={{ color: colors.textSecondary, marginTop: 12 }}>
              (Sleep & match komt in volgende update)
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom button */}
      {!showResult ? (
        <Pressable
          onPress={checkAnswer}
          style={[styles.btn, { backgroundColor: colors.primary }]}
        >
          <Text style={styles.btnText}>Controleren</Text>
        </Pressable>
      ) : (
        <Pressable
          onPress={nextQuestion}
          style={[
            styles.btn,
            { backgroundColor: isCorrect ? colors.success : colors.error },
          ]}
        >
          <Text style={styles.btnText}>
            {isCorrect ? 'Verder →' : 'Oké, ik snap het'}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
    gap: 12,
  },
  exitBtn: { padding: 8 },
  progressBg: {
    flex: 1,
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 6 },
  qType: { fontSize: 12, fontWeight: '700', marginBottom: 8 },
  question: { fontSize: 20, fontWeight: '600', marginBottom: 20 },
  option: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 10,
  },
  typeInput: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },
  flashcard: {
    padding: 40,
    borderRadius: 20,
    minHeight: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  matchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  btn: {
    margin: 16,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  finishTitle: { fontSize: 26, fontWeight: '800', marginTop: 12 },
});
