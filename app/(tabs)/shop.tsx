import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  useColorScheme,
  Alert,
} from 'react-native';
import { useAppStore } from '../../store/useAppStore';
import { SHOP_ITEMS } from '../../constants/ShopItems';
import { Colors } from '../../constants/Colors';
import * as Haptics from 'expo-haptics';

export default function ShopScreen() {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];
  const { stats, buyItem, equipItem } = useAppStore();

  const handleBuy = (item: (typeof SHOP_ITEMS)[0]) => {
    if (stats.ownedItems.includes(item.id) && item.category !== 'powerup' && item.category !== 'chest') {
      // Al in bezit → equippen
      equipItem(item.id);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('Aangetrokken!', `${item.name} is nu actief op je mascotte.`);
      return;
    }

    if (stats.coins < item.price) {
      Alert.alert('Niet genoeg coins', `Je hebt ${item.price} coins nodig.`);
      return;
    }

    const success = buyItem(item.id, item.price);
    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      if (item.category === 'chest') {
        // Simpele random beloning
        const rewards = [
          'Je hebt 2 Streak Freezes gewonnen!',
          'Jackpot! +400 coins!',
          'Zeldzame Wizard Hoed ontgrendeld!',
        ];
        Alert.alert('🎁 Schatkist geopend!', rewards[Math.floor(Math.random() * rewards.length)]);
      } else {
        Alert.alert('Gekocht!', `${item.name} is toegevoegd aan je inventaris.`);
      }
    }
  };

  const categories = [
    { key: 'powerup', title: '⚡ Power-ups' },
    { key: 'outfit', title: '👗 Mascotte Outfits' },
    { key: 'theme', title: '🎨 Thema\'s' },
    { key: 'chest', title: '🎁 Mystery' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>StudyShop</Text>
        <Text style={{ fontSize: 18, fontWeight: '700' }}>🪙 {stats.coins}</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        {categories.map((cat) => (
          <View key={cat.key} style={{ marginBottom: 24 }}>
            <Text style={[styles.catTitle, { color: colors.text }]}>
              {cat.title}
            </Text>
            {SHOP_ITEMS.filter((i) => i.category === cat.key).map((item) => {
              const owned = stats.ownedItems.includes(item.id);
              const equipped = stats.equippedItems.includes(item.id);

              return (
                <Pressable
                  key={item.id}
                  onPress={() => handleBuy(item)}
                  style={[
                    styles.card,
                    {
                      backgroundColor: colors.card,
                      borderColor: equipped ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text style={{ fontSize: 32 }}>{item.emoji}</Text>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={{ color: colors.text, fontWeight: '700' }}>
                      {item.name}
                    </Text>
                    <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
                      {item.description}
                    </Text>
                  </View>
                  <View style={styles.priceBox}>
                    <Text style={{ fontWeight: '700', color: colors.gold }}>
                      {owned && item.category !== 'powerup' && item.category !== 'chest'
                        ? equipped
                          ? '✓ Actief'
                          : 'Equip'
                        : `${item.price} 🪙`}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 55,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  title: { fontSize: 24, fontWeight: '800' },
  catTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 2,
    marginBottom: 10,
  },
  priceBox: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
});
