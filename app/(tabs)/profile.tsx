import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useColorScheme,
  Alert,
} from 'react-native';
import { useAppStore } from '../../store/useAppStore';
import { Colors } from '../../constants/Colors';
import { supabase } from '../../lib/supabase';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];
  const { stats } = useAppStore();
  const router = useRouter();

  const handleLogout = async () => {
    Alert.alert('Uitloggen', 'Weet je zeker dat je wilt uitloggen?', [
      { text: 'Annuleren', style: 'cancel' },
      {
        text: 'Uitloggen',
        style: 'destructive',
        onPress: async () => {
          await supabase.auth.signOut();
          // In echte app: router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>Profiel</Text>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={{ fontSize: 64, textAlign: 'center' }}>
          🦉
          {stats.equippedItems.includes('glasses_cool') && '🕶️'}
          {stats.equippedItems.includes('hat_wizard') && '🧙'}
          {stats.equippedItems.includes('crown_gold') && '👑'}
        </Text>
        <Text style={[styles.name, { color: colors.text }]}>Studieheld</Text>
      </View>

      <View style={[styles.statsGrid, { backgroundColor: colors.card }]}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>🔥 {stats.streak}</Text>
          <Text style={{ color: colors.textSecondary }}>Streak</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>⭐ {stats.xp}</Text>
          <Text style={{ color: colors.textSecondary }}>XP</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>🪙 {stats.coins}</Text>
          <Text style={{ color: colors.textSecondary }}>Coins</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>❄️ {stats.streakFreezes}</Text>
          <Text style={{ color: colors.textSecondary }}>Freezes</Text>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, marginTop: 16 }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Gekochte items
        </Text>
        <Text style={{ color: colors.textSecondary }}>
          {stats.ownedItems.length === 0
            ? 'Nog niets gekocht in de shop.'
            : stats.ownedItems.join(', ')}
        </Text>
      </View>

      <Pressable
        onPress={handleLogout}
        style={[styles.logoutBtn, { backgroundColor: colors.error }]}
      >
        <Text style={{ color: '#fff', fontWeight: '700' }}>Uitloggen</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: {
    paddingTop: 55,
    paddingBottom: 16,
    marginHorizontal: -16,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  title: { fontSize: 24, fontWeight: '800' },
  card: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  name: { fontSize: 22, fontWeight: '700', marginTop: 8 },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 16,
    marginTop: 16,
    padding: 12,
  },
  statBox: {
    width: '50%',
    padding: 12,
    alignItems: 'center',
  },
  statValue: { fontSize: 22, fontWeight: '800' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  logoutBtn: {
    marginTop: 30,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
});
