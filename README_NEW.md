# 🏋️ MyGymBuddy

A minimalistic black & white themed gym weight lifting logging mobile app built with React Native and Expo.

![Version](https://img.shields.io/badge/version-1.0.0-black)
![React Native](https://img.shields.io/badge/React_Native-0.81.5-black)
![Expo](https://img.shields.io/badge/Expo-~54.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-~5.9-black)

## ✨ Features

### 📱 Complete Fitness Tracking
- **22,000+ Exercise Library** - Comprehensive database with instructions and muscle groups
- **Workout Logging** - Track sets, reps, and weights in real-time
- **Progress Analytics** - Visualize your strength gains and workout consistency
- **Body Measurements** - Track weight and body measurements over time
- **Personal Records** - Automatic PR tracking and celebrations
- **Workout History** - Complete history of all your training sessions

### 🎨 Design Philosophy
- **Minimalistic** - Clean, distraction-free interface
- **Black & White** - No gradients, just pure contrast
- **Scannable** - Clear hierarchy and generous white space
- **Fast** - Optimized for quick workout logging

### 🔧 Technical Highlights
- **Expo Router** - File-based routing for intuitive navigation
- **TypeScript** - Type-safe codebase
- **Modular Architecture** - Organized by feature modules
- **Reusable Components** - Custom UI component library
- **Responsive Design** - Works on all screen sizes

## 📂 Project Structure

```
mygymbuddy/
├── app/                    # Expo Router screens
│   ├── (auth)/            # Authentication flow
│   ├── (setup)/           # User onboarding
│   ├── (tabs)/            # Main app tabs
│   ├── workouts/          # Workout management
│   ├── log/               # Tracking screens
│   └── settings/          # User settings
├── components/ui/          # Reusable UI components
├── constants/             # Theme and exercise data
└── types/                 # TypeScript definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or bun
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   cd /Users/kushalsrinivas/apps/mygymbuddy
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

## 📱 App Modules

### 🔐 Auth Module
- Splash screen with branding
- Onboarding slides for new users
- Login and sign up
- Password recovery

### 👤 User Setup
- Profile setup (name, gender, DOB, height, weight)
- Goals and preferences configuration
- Experience level selection

### 🏠 Home
- Current streak and stats
- Quick actions (Start Workout, Log Weight)
- Recent workouts feed
- Weekly goal progress

### 💪 Workouts
- Browse workout templates
- Exercise library (22k+ exercises)
- Active workout tracking
- Create custom workouts
- Workout history

### 📝 Log
- Quick log workout
- Log body weight
- Log body measurements

### 📊 Progress
- Stats overview (workouts, volume, time)
- Weight progress tracking
- Personal records
- Muscle group frequency
- Time period filters

### ⚙️ Profile & Settings
- User profile management
- Goals and preferences
- Workout reminders
- App settings (units, notifications)
- Support and help

## 🎨 Design System

### Colors
```typescript
Primary: #000000 (Black)
Secondary: #FFFFFF (White)
Background: #FFFFFF
Surface: #FAFAFA
Border: #E5E5E5

Grays:
- 50: #FAFAFA
- 100: #F5F5F5
- 200: #E5E5E5
- 300: #D4D4D4
- 400: #A3A3A3
- 500: #737373
- 600: #525252
- 700: #404040
- 800: #262626
- 900: #171717
```

### Typography
```typescript
Sizes: 12, 14, 16, 18, 20, 24, 30, 36, 48
Weights: 300, 400, 500, 600, 700
```

### Spacing
```typescript
xs: 4, sm: 8, md: 16, lg: 24, xl: 32, 2xl: 40, 3xl: 48
```

## 🧩 Component Library

### Button
```tsx
<Button 
  title="Log Workout"
  variant="primary" // primary | secondary | outline | ghost
  size="md"         // sm | md | lg
  onPress={handlePress}
  fullWidth
  loading={isLoading}
/>
```

### Input
```tsx
<Input
  label="Email"
  placeholder="your.email@example.com"
  value={email}
  onChangeText={setEmail}
  error={emailError}
  leftIcon={<Icon />}
/>
```

### Card
```tsx
<Card 
  variant="outlined" // default | outlined | elevated
  onPress={handlePress}
>
  <Text>Card Content</Text>
</Card>
```

### Chip
```tsx
<Chip
  label="Beginner"
  selected={isSelected}
  onPress={handleSelect}
  size="md" // sm | md
/>
```

## 📊 Data Models

### Exercise
22,000+ exercises with:
- Name, category, level
- Primary and secondary muscles
- Equipment required
- Step-by-step instructions
- Force type and mechanic

### Workout
- Template vs Session distinction
- Multiple exercises
- Sets with weight, reps, duration
- Notes and duration tracking

### Progress
- Total workouts and volume
- Current and longest streaks
- Personal records
- Muscle group frequency

## 🔄 Navigation Flow

```
Entry Point
    ↓
Auth Flow (if not authenticated)
    ↓
User Setup (if first time)
    ↓
Main App Tabs
    ├── Home
    ├── Workouts → Exercise Library → Exercise Detail
    ├── Log → Weight/Measurements
    ├── Progress
    └── Profile → Settings
```

## 🛠️ Development

### File Structure Convention
- **Screens**: `app/(module)/screen-name.tsx`
- **Components**: `components/ui/ComponentName.tsx`
- **Types**: `types/index.ts`
- **Constants**: `constants/file-name.ts`

### Naming Conventions
- **Components**: PascalCase (e.g., `Button.tsx`)
- **Screens**: kebab-case (e.g., `edit-profile.tsx`)
- **Functions**: camelCase (e.g., `handlePress`)
- **Constants**: UPPER_SNAKE_CASE or camelCase for objects

### Code Style
- TypeScript for type safety
- Functional components with hooks
- StyleSheet for styling (no inline styles)
- Consistent spacing and formatting
- Comments for complex logic

## 📝 Available Scripts

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web browser
npm run web

# Lint code
npm run lint

# Reset project (clear build cache)
npm run reset-project
```

## 🔮 Future Enhancements

### Phase 1 - Data Persistence
- [ ] Implement AsyncStorage for local data
- [ ] Add SQLite for workout history
- [ ] Implement data sync with backend

### Phase 2 - Advanced Features
- [ ] Add rest timer between sets
- [ ] Implement workout templates
- [ ] Add progress charts (react-native-chart-kit)
- [ ] Enable progress photo uploads
- [ ] Add workout sharing

### Phase 3 - Social Features
- [ ] User profiles and following
- [ ] Workout feed
- [ ] Exercise form videos
- [ ] Community challenges

### Phase 4 - Pro Features
- [ ] Dark mode variant
- [ ] Custom workout programs
- [ ] Advanced analytics
- [ ] Export data to CSV
- [ ] Integration with fitness trackers

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

Private project - All rights reserved

## 👤 Author

Built with 💪 by Kushal Srinivas

## 📚 Documentation

- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Detailed project architecture
- [SCREENS_OVERVIEW.md](./SCREENS_OVERVIEW.md) - Complete screens documentation

## 🙏 Acknowledgments

- Exercise database: 22,000+ exercises from public domain
- Icons: Ionicons by Expo
- Framework: React Native and Expo team

---

**Track. Lift. Progress.** 🏋️

