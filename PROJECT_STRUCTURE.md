# MyGymBuddy - Project Structure

## Overview
MyGymBuddy is a minimalistic black & white themed gym weight lifting logging mobile app built with React Native, Expo, and Expo Router.

## Tech Stack
- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Language**: TypeScript
- **Styling**: React Native StyleSheet (no CSS-in-JS libraries)
- **Theme**: Minimalistic Black & White

## Folder Structure

```
mygymbuddy/
├── app/                          # Expo Router app directory
│   ├── (auth)/                   # Auth Module (grouped route)
│   │   ├── _layout.tsx          # Auth layout
│   │   ├── splash.tsx           # Splash screen
│   │   ├── onboarding.tsx       # Onboarding flow
│   │   ├── login.tsx            # Login screen
│   │   ├── signup.tsx           # Sign up screen
│   │   └── forgot-password.tsx  # Password recovery
│   │
│   ├── (setup)/                  # User Setup Module (grouped route)
│   │   ├── _layout.tsx          # Setup layout
│   │   ├── profile.tsx          # Basic profile setup
│   │   └── goals.tsx            # Goals & preferences setup
│   │
│   ├── (tabs)/                   # Main App Tabs (grouped route)
│   │   ├── _layout.tsx          # Tab navigation layout
│   │   ├── index.tsx            # Home tab
│   │   ├── workouts.tsx         # Workouts tab
│   │   ├── log.tsx              # Quick log tab
│   │   ├── progress.tsx         # Progress/Analytics tab
│   │   └── profile.tsx          # Profile tab
│   │
│   ├── workouts/                 # Workouts Module
│   │   ├── exercises.tsx        # Exercise library list
│   │   ├── exercises/[id].tsx   # Exercise detail (dynamic route)
│   │   ├── active.tsx           # Active workout screen
│   │   ├── create.tsx           # Create/edit workout
│   │   ├── history.tsx          # Workout history
│   │   └── summary.tsx          # Workout completion summary
│   │
│   ├── log/                      # Tracking Module
│   │   ├── weight.tsx           # Log body weight
│   │   └── measurements.tsx     # Log body measurements
│   │
│   ├── settings/                 # Profile & Settings Module
│   │   ├── index.tsx            # Main settings screen
│   │   ├── edit-profile.tsx     # Edit user profile
│   │   ├── goals.tsx            # Edit goals & preferences
│   │   └── reminders.tsx        # Workout reminders
│   │
│   ├── _layout.tsx              # Root layout
│   └── index.tsx                # App entry point
│
├── components/                   # Reusable components
│   └── ui/                      # UI component library
│       ├── Button.tsx           # Button component
│       ├── Input.tsx            # Input field component
│       ├── Card.tsx             # Card container component
│       ├── Screen.tsx           # Screen wrapper component
│       ├── Chip.tsx             # Chip/tag component
│       └── Divider.tsx          # Divider component
│
├── constants/                    # App constants
│   ├── theme.ts                 # Theme configuration (colors, typography, spacing)
│   └── excercise.ts            # Exercise database (22k+ exercises)
│
├── types/                        # TypeScript type definitions
│   └── index.ts                 # All app types (Exercise, Workout, User, etc.)
│
└── assets/                       # Static assets (images, fonts)
```

## Key Features by Module

### Auth Module
- Splash screen with app branding
- Onboarding slides for new users
- Login/Sign up with email
- Password recovery

### User Setup Module
- Profile setup (name, gender, DOB, height, weight)
- Goals & preferences configuration
- Experience level selection
- Workout frequency goals

### Main App - Tabs

#### 1. Home Tab
- Welcome message
- Current streak and stats
- Quick action buttons
- Recent workouts
- Weekly goal progress

#### 2. Workouts Tab
- Workout templates list
- Quick start empty workout
- Exercise library access
- Workout history
- Create/edit workouts

#### 3. Log Tab
- Quick logging options
- Log workout
- Log weight
- Log body measurements
- Recent logs history

#### 4. Progress Tab
- Time period filters (week, month, 3 months, year)
- Stats overview (workouts, time, volume, streak)
- Body weight progress
- Personal records
- Muscle group frequency

#### 5. Profile Tab
- User profile info
- Stats summary cards
- Body stats
- Settings access
- Logout option

### Workouts Module
- **Exercise Library**: Browse 22k+ exercises with search and filters
- **Exercise Detail**: View instructions, muscles worked, equipment needed
- **Active Workout**: Track sets, reps, weight in real-time
- **Workout Create**: Build custom workout templates
- **History**: View past workout sessions
- **Summary**: Post-workout completion summary with stats

### Tracking Module
- **Log Weight**: Track body weight over time
- **Body Measurements**: Track chest, waist, hips, biceps, etc.

### Settings Module
- **Edit Profile**: Update user information
- **Goals & Preferences**: Modify fitness goals
- **Workout Reminders**: Set up workout notifications
- **App Settings**: Units, notifications, privacy
- **Support**: Help center, contact, rate app

## Design System

### Colors
```typescript
- Primary: #000000 (Black)
- Secondary: #FFFFFF (White)
- Grays: 50-900 scale for subtle elements
- Background: #FFFFFF
- Surface: #FAFAFA
- Text: Primary (#000000), Secondary (#737373), Tertiary (#A3A3A3)
- Border: #E5E5E5
```

### Typography
```typescript
- Font Sizes: xs (12), sm (14), base (16), lg (18), xl (20), 2xl (24), 3xl (30), 4xl (36), 5xl (48)
- Font Weights: light (300), regular (400), medium (500), semibold (600), bold (700)
```

### Spacing
```typescript
- xs: 4, sm: 8, md: 16, lg: 24, xl: 32, 2xl: 40, 3xl: 48
```

### Border Radius
```typescript
- none: 0, sm: 4, md: 8, lg: 12, xl: 16, full: 9999
```

## Component Library

### Button
- Variants: primary, secondary, outline, ghost
- Sizes: sm, md, lg
- States: disabled, loading
- Props: fullWidth option

### Input
- Label and error message support
- Left/right icon slots
- Hint text support
- Multiline support

### Card
- Variants: default, outlined, elevated
- Pressable option with onPress
- Consistent padding and styling

### Screen
- SafeAreaView wrapper
- Scrollable option
- Consistent background

### Chip
- Selection state
- Sizes: sm, md
- Used for filters and tags

### Divider
- Horizontal and vertical variants
- Consistent theming

## Navigation Structure

```
/ (index.tsx) → Redirects to auth or tabs based on auth state
├── (auth) - Stack navigation
│   ├── splash
│   ├── onboarding
│   ├── login
│   ├── signup
│   └── forgot-password
├── (setup) - Stack navigation
│   ├── profile
│   └── goals
└── (tabs) - Tab navigation
    ├── home
    ├── workouts
    ├── log
    ├── progress
    └── profile
```

## Data Types

### Exercise
- 22,000+ exercises from exercise database
- Properties: name, muscles, equipment, instructions, images, level, category

### Workout
- Template vs Session distinction
- Exercises with sets, reps, weight tracking
- Duration and notes

### User Profile
- Personal info, goals, preferences
- Body measurements history
- Weight tracking

### Progress Analytics
- Total workouts, volume, duration
- Current and longest streaks
- Personal records
- Muscle group frequency

## Next Steps / TODOs

1. **State Management**: Implement Context API or Zustand for global state
2. **Data Persistence**: Add AsyncStorage or SQLite for local data
3. **Backend Integration**: Connect to API for user authentication and data sync
4. **Charts**: Add chart library (e.g., react-native-chart-kit) for progress visualization
5. **Animations**: Add smooth transitions with Reanimated
6. **Image Picker**: Allow users to upload profile photos and progress pictures
7. **Rest Timer**: Implement countdown timer between sets
8. **Workout Templates**: Add pre-built workout programs
9. **Export Data**: Allow users to export workout data to CSV
10. **Dark Mode**: Implement black background with white text variant (future)

## Running the App

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

## Notes
- All screens follow the minimalistic black & white theme
- No gradients used anywhere in the app
- Clean, scannable UI with generous white space
- Typography hierarchy is clear and consistent
- All interactive elements have proper touch targets (min 44px)

