export type ShopItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'powerup' | 'outfit' | 'theme' | 'chest';
  emoji: string;
};

export const SHOP_ITEMS: ShopItem[] = [
  // Power-ups
  {
    id: 'streak_freeze',
    name: 'Streak Freeze',
    price: 150,
    description: 'Beschermt je streak 1 dag als je vergeet te studeren (max 2)',
    category: 'powerup',
    emoji: '❄️',
  },
  {
    id: '2x_coins',
    name: '2x Coin Boost',
    price: 100,
    description: '15 minuten lang dubbele coins bij voltooide bolletjes',
    category: 'powerup',
    emoji: '⚡',
  },
  {
    id: 'hint_5050',
    name: '50/50 Hint',
    price: 75,
    description: 'Verwijdert 2 foute antwoorden bij een meerkeuzevraag',
    category: 'powerup',
    emoji: '💡',
  },
  {
    id: 'second_chance',
    name: 'Tweede Kans Schild',
    price: 120,
    description: '1 gratis fout in een bolletje zonder herhaling',
    category: 'powerup',
    emoji: '🛡️',
  },

  // Outfits
  {
    id: 'glasses_cool',
    name: 'Coole Zonnebril',
    price: 100,
    description: 'Stijlvolle look voor je mascotte',
    category: 'outfit',
    emoji: '🕶️',
  },
  {
    id: 'hat_wizard',
    name: 'Wizard Hoed',
    price: 250,
    description: 'Magische hoed voor echte studiewizard',
    category: 'outfit',
    emoji: '🧙',
  },
  {
    id: 'headphones_gaming',
    name: 'Gaming Koptelefoon',
    price: 300,
    description: 'Focus mode activated',
    category: 'outfit',
    emoji: '🎧',
  },
  {
    id: 'crown_gold',
    name: 'Gouden Kroon',
    price: 1000,
    description: 'Voor de echte StudyQuest koning/koningin',
    category: 'outfit',
    emoji: '👑',
  },
  {
    id: 'bandana_ninja',
    name: 'Ninja Bandana',
    price: 200,
    description: 'Snel en stil studeren',
    category: 'outfit',
    emoji: '🥷',
  },

  // Themes
  {
    id: 'theme_cyberpunk',
    name: 'Cyberpunk Neon',
    price: 300,
    description: 'Fel neon kleurenpalet',
    category: 'theme',
    emoji: '🌆',
  },
  {
    id: 'theme_midnight',
    name: 'Midnight OLED',
    price: 250,
    description: 'Diep zwart + blauw',
    category: 'theme',
    emoji: '🌑',
  },
  {
    id: 'theme_sakura',
    name: 'Sakura Roze',
    price: 250,
    description: 'Zachte roze sakura sfeer',
    category: 'theme',
    emoji: '🌸',
  },
  {
    id: 'theme_matrix',
    name: 'Matrix Groen',
    price: 400,
    description: 'Klassieke matrix look',
    category: 'theme',
    emoji: '💻',
  },

  // Mystery
  {
    id: 'mystery_chest',
    name: 'Studie Schatkist',
    price: 150,
    description: 'Willekeurige beloning: outfit, freezes of jackpot coins!',
    category: 'chest',
    emoji: '🎁',
  },
];
