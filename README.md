# StudyQuest 🦉

Moderne studeer-app in de stijl van Duolingo + StudyGo.

## Features
- Duolingo-stijl leerpad met bolletjes
- AI Note-to-Study (OpenAI) → maakt automatisch vragen
- Coins + Shop (power-ups, outfits, thema's, mystery chest)
- Streak systeem + XP
- Dark / Light mode
- GitHub Actions → automatische APK build

## Snel starten

```bash
npm install
cp .env.example .env
# Vul je keys in .env
npx expo start
```

## GitHub Secrets instellen

Ga naar je repo → Settings → Secrets and variables → Actions → New repository secret

Voeg deze 3 secrets toe:

1. `EXPO_PUBLIC_SUPABASE_URL`  
   → je Supabase project URL

2. `EXPO_PUBLIC_SUPABASE_ANON_KEY`  
   → je Supabase anon/public key

3. `EXPO_PUBLIC_OPENAI_API_KEY`  
   → je OpenAI API key (sk-...)

## APK downloaden

1. Push naar `main` of start de workflow handmatig (Actions tab)
2. Wacht tot de job klaar is
3. Download het artifact **StudyQuest-APK**
4. Installeer de .apk op je telefoon (onbekende bronnen toestaan)

## Database (Supabase) – optioneel

Maak deze tabellen aan als je cloud sync wilt:

- subjects (id, user_id, name, color)
- chapters (id, subject_id, title, order_index)
- lessons (id, chapter_id, title, order_index, questions jsonb, completed)
- profiles (id, username, xp, coins, streak, last_study_date, owned_items, equipped_items)

De huidige versie werkt ook volledig offline via Zustand + AsyncStorage.
