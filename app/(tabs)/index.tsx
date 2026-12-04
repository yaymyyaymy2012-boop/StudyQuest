import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  useColorScheme,
  Modal,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../store/useAppStore';
import { Colors } from '../../constants/Colors';
import * as Haptics from 'expo-haptics';

export default function StudyScreen() {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];
  const router = useRouter();
  const {
    stats,
    activeSubjectId,
    activeChapterId,
    subjects,
    chapters,
    lessons,
    setActiveSubject,
    setActiveChapter,
  } = useAppStore();

  const [menuOpen, setMenuOpen] = useState(false);
  const [fabOpen, setFabOpen] = useState(false);

  const activeSubject = subjects.find((s) => s.id === activeSubjectId);
  const activeChapter = chapters.find((c) => c.id === activeChapterId);
  const chapterLessons = lessons
    .filter((l) => l.chapter_id === activeChapterId)
    .sort((a, b) => a.order_index - b.order_index);

  const handleBubblePress = (lesson: any, index: number) => {
    // Check of vorige les voltooid is
    if (index > 0 && !chapterLessons[index - 1]?.completed) {
      Alert.alert('Nog niet beschikbaar', 'Maak eerst de vorige les af!');
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(`/study/${lesson.id}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Pressable onPress={() => setMenuOpen(true)} style={styles.menuBtn}>
          <Text style={{ fontSize: 24 }}>☰</Text>
        </Pressable>

        <View style={styles.headerCenter}>
          <Text style={[styles.subjectTitle, { color: colors.text }]}>
            {activeSubject?.name || 'Kies een vak'}
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
            {activeChapter?.title || 'Geen hoofdstuk'}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <Text style={styles.stat}>🔥 {stats.streak}</Text>
          <Text style={styles.stat}>⭐ {stats.xp}</Text>
          <Text style={styles.stat}>🪙 {stats.coins}</Text>
        </View>
      </View>

      {/* Mascotte bericht */}
      <View style={[styles.mascotBox, { backgroundColor: colors.card }]}>
        <Text style={{ fontSize: 40 }}>🦉</Text>
        <Text style={{ flex: 1, color: colors.text, marginLeft: 12 }}>
          {stats.streak > 0
            ? `Goed bezig! Je hebt al ${stats.streak} dagen op rij gestudeerd!`
            : 'Laten we vandaag beginnen met studeren!'}
        </Text>
      </View>

      {/* Leerpad */}
      <ScrollView contentContainerStyle={styles.pathContainer}>
        {chapterLessons.length === 0 ? (
          <View style={styles.empty}>
            <Text style={{ color: colors.textSecondary, textAlign: 'center' }}>
              Nog geen lessen.{'\n'}Druk op de + knop om notities te importeren
              en AI een leerpad te laten maken.
            </Text>
          </View>
        ) : (
          chapterLessons.map((lesson, index) => {
            const isLocked = index > 0 && !chapterLessons[index - 1]?.completed;
            const isCurrent =
              !lesson.completed &&
              (index === 0 || chapterLessons[index - 1]?.completed);

            return (
              <Pressable
                key={lesson.id}
                onPress={() => handleBubblePress(lesson, index)}
                style={[
                  styles.bubble,
                  {
                    backgroundColor: lesson.completed
                      ? colors.gold
                      : isCurrent
                      ? colors.primary
                      : colors.card,
                    borderColor: isLocked ? colors.border : colors.primary,
                    opacity: isLocked ? 0.5 : 1,
                    marginLeft: index % 2 === 0 ? 40 : 120,
                  },
                ]}
              >
                <Text style={{ fontSize: 28 }}>
                  {lesson.completed ? '✅' : isLocked ? '🔒' : '📖'}
                </Text>
                <Text
                  style={{
                    color: lesson.completed || isCurrent ? '#fff' : colors.text,
                    fontWeight: '600',
                    marginTop: 4,
                    textAlign: 'center',
                  }}
                >
                  {lesson.title}
                </Text>
              </Pressable>
            );
          })
        )}
      </ScrollView>

      {/* FAB */}
      <Pressable
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => setFabOpen(true)}
      >
        <Text style={{ fontSize: 32, color: '#fff' }}>+</Text>
      </Pressable>

      {/* FAB Menu */}
      <Modal visible={fabOpen} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setFabOpen(false)}>
          <View style={[styles.fabMenu, { backgroundColor: colors.card }]}>
            <Pressable
              style={styles.fabOption}
              onPress={() => {
                setFabOpen(false);
                router.push('/add/subject');
              }}
            >
              <Text style={{ fontSize: 18 }}>📚 Nieuw Vak</Text>
            </Pressable>
            <Pressable
              style={styles.fabOption}
              onPress={() => {
                setFabOpen(false);
                router.push('/add/chapter');
              }}
            >
              <Text style={{ fontSize: 18 }}>📂 Nieuw Hoofdstuk</Text>
            </Pressable>
            <Pressable
              style={styles.fabOption}
              onPress={() => {
                setFabOpen(false);
                router.push('/add/notes');
              }}
            >
              <Text style={{ fontSize: 18 }}>✨ Notities → AI Leerpad</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      {/* Side Menu */}
      <Modal visible={menuOpen} transparent animationType="slide">
        <View style={styles.sideMenuOverlay}>
          <View style={[styles.sideMenu, { backgroundColor: colors.card }]}>
            <Text style={[styles.sideTitle, { color: colors.text }]}>
              Vakken & Hoofdstukken
            </Text>

            <ScrollView>
              {subjects.map((sub) => (
                <View key={sub.id} style={{ marginBottom: 12 }}>
                  <Pressable
                    onPress={() => setActiveSubject(sub.id)}
                    style={{
                      padding: 10,
                      backgroundColor:
                        activeSubjectId === sub.id
                          ? colors.primary + '33'
                          : 'transparent',
                      borderRadius: 8,
                    }}
                  >
                    <Text style={{ color: colors.text, fontWeight: '700' }}>
                      {sub.name}
                    </Text>
                  </Pressable>
                  {chapters
                    .filter((c) => c.subject_id === sub.id)
                    .map((ch) => (
                      <Pressable
                        key={ch.id}
                        onPress={() => {
                          setActiveSubject(sub.id);
                          setActiveChapter(ch.id);
                          setMenuOpen(false);
                        }}
                        style={{
                          paddingVertical: 8,
                          paddingLeft: 20,
                          backgroundColor:
                            activeChapterId === ch.id
                              ? colors.secondary + '22'
                              : 'transparent',
                        }}
                      >
                        <Text style={{ color: colors.textSecondary }}>
                          → {ch.title}
                        </Text>
                      </Pressable>
                    ))}
                </View>
              ))}
            </ScrollView>

            <Pressable
              onPress={() => setMenuOpen(false)}
              style={[styles.closeBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={{ color: '#fff', fontWeight: '700' }}>Sluiten</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 16,
    elevation: 4,
  },
  menuBtn: { padding: 8 },
  headerCenter: { flex: 1, marginLeft: 8 },
  subjectTitle: { fontSize: 18, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 10 },
  stat: { fontSize: 14, fontWeight: '600' },
  mascotBox: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 14,
    borderRadius: 16,
  },
  pathContainer: {
    paddingVertical: 20,
    paddingBottom: 100,
  },
  bubble: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    elevation: 3,
  },
  empty: { padding: 40, alignItems: 'center' },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 90,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  fabMenu: {
    margin: 20,
    borderRadius: 16,
    padding: 8,
  },
  fabOption: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sideMenuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    flexDirection: 'row',
  },
  sideMenu: {
    width: '80%',
    height: '100%',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  sideTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
  },
  closeBtn: {
    marginVertical: 20,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
});
