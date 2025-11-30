# MyGymBuddy - Complete Screens Overview

## Auth Module

### 1. Splash Screen (`/(auth)/splash.tsx`)
- **Purpose**: Initial loading screen
- **Features**:
  - App logo "GYMBUDDY"
  - Tagline: "Track. Lift. Progress."
  - Auto-navigates to onboarding or main app
  - Clean, centered layout

### 2. Onboarding (`/(auth)/onboarding.tsx`)
- **Purpose**: Introduce new users to app features
- **Features**:
  - 3 slides with key features
  - Horizontal pagination with dots
  - Skip button (top right)
  - "Get Started" button on last slide
  - Swipeable slides

### 3. Login (`/(auth)/login.tsx`)
- **Purpose**: User authentication
- **Features**:
  - Email input
  - Password input
  - "Forgot Password?" link
  - Login button with loading state
  - "Don't have an account? Sign Up" link

### 4. Sign Up (`/(auth)/signup.tsx`)
- **Purpose**: New user registration
- **Features**:
  - Name input
  - Email input
  - Password input
  - Confirm password input
  - Sign up button with loading state
  - "Already have an account? Log In" link

### 5. Forgot Password (`/(auth)/forgot-password.tsx`)
- **Purpose**: Password recovery
- **Features**:
  - Email input
  - Send reset link button
  - Success confirmation screen
  - Back to login option

---

## User Setup Module

### 6. Profile Setup (`/(setup)/profile.tsx`)
- **Purpose**: Collect basic user information
- **Features**:
  - Progress indicator (1 of 2)
  - Full name input
  - Gender selection (Male/Female/Other chips)
  - Date of birth input
  - Height input (cm)
  - Weight input (kg)
  - Continue button
  - Skip option

### 7. Goals Setup (`/(setup)/goals.tsx`)
- **Purpose**: Set fitness goals and preferences
- **Features**:
  - Progress indicator (2 of 2)
  - Primary goal selection (6 options)
  - Experience level cards (Beginner to Expert)
  - Weekly workout frequency (2-6 days)
  - "Get Started" button
  - Skip option

---

## Main App - Tab Navigation

### 8. Home Tab (`/(tabs)/index.tsx`)
- **Purpose**: Dashboard and quick overview
- **Features**:
  - Welcome message with user name
  - Notification icon
  - Stats card: Day Streak, Workouts, Total kg
  - Quick action cards:
    - Start Workout
    - Log Weight
  - Recent workouts list with details
  - Weekly workout goal progress bar
  - "See All" links for history

### 9. Workouts Tab (`/(tabs)/workouts.tsx`)
- **Purpose**: Manage workout templates and start workouts
- **Features**:
  - Page title with "Add" button
  - Filter chips (All, Upper Body, Lower Body, Full Body)
  - "Start Empty Workout" button
  - My Workouts section:
    - Workout cards with name, exercises count, duration
    - Last performed date
    - Play button to start workout
  - "Browse All Exercises" button
  - "History" link

### 10. Log Tab (`/(tabs)/log.tsx`)
- **Purpose**: Quick access to logging features
- **Features**:
  - Page title and subtitle
  - Log options cards:
    - Log Workout (with barbell icon)
    - Log Weight (with scale icon)
    - Log Body Measurements (with body icon)
  - Recent logs section showing history

### 11. Progress Tab (`/(tabs)/progress.tsx`)
- **Purpose**: View fitness analytics and progress
- **Features**:
  - Period filters (Week, Month, 3 Months, Year)
  - Stats overview grid:
    - Total workouts
    - Total time
    - Volume lifted
    - Current streak
  - Body weight card with trend chart placeholder
  - Personal records list
  - Muscle group frequency bars

### 12. Profile Tab (`/(tabs)/profile.tsx`)
- **Purpose**: User profile and settings access
- **Features**:
  - Avatar with initials
  - User name and email
  - Stats cards (Workouts, Total kg, Streak)
  - Body stats (Weight, Height, BMI)
  - Menu items:
    - Edit Profile
    - Goals & Preferences
    - Workout Reminders
    - Settings
  - Log out button
  - App version number

---

## Workouts Module

### 13. Exercise Library (`/workouts/exercises.tsx`)
- **Purpose**: Browse and search all exercises
- **Features**:
  - Search bar with icon
  - Muscle group filter chips
  - Exercise list with:
    - Exercise name
    - Primary muscles
    - Experience level
    - Equipment needed
  - Tap to view exercise details
  - Back button

### 14. Exercise Detail (`/workouts/exercises/[id].tsx`)
- **Purpose**: Detailed exercise information
- **Features**:
  - Exercise name (large heading)
  - Category chips (level, category, mechanic)
  - Info cards (Equipment, Force)
  - Primary muscles list
  - Secondary muscles list (if any)
  - Step-by-step instructions with numbers
  - "Add to Workout" button
  - Back and favorite buttons

### 15. Active Workout (`/workouts/active.tsx`)
- **Purpose**: Track workout in progress
- **Features**:
  - Workout name in header
  - Live duration timer
  - Close and menu buttons
  - Exercise cards with:
    - Exercise name
    - Set tracking table (SET, KG, REPS columns)
    - Input fields for weight and reps
    - Checkmark circles to complete sets
    - "Add Set" button
    - Swap exercise option
  - "Add Exercise" button
  - "Finish Workout" button

### 16. Create Workout (`/workouts/create.tsx`)
- **Purpose**: Build custom workout templates
- **Features**:
  - Workout name input
  - Description input (optional)
  - Exercises section:
    - Empty state with icon
    - Exercise cards (when added)
    - Remove exercise option
  - "Add Exercise" button
  - Save button in header
  - Close button

### 17. Workout History (`/workouts/history.tsx`)
- **Purpose**: View past workout sessions
- **Features**:
  - Filter chips (All, This Week, This Month, This Year)
  - Workout cards showing:
    - Workout name
    - Date and time
    - Duration
    - Number of exercises
    - Total volume lifted
  - Tap to view session details
  - Back button

### 18. Workout Summary (`/workouts/summary.tsx`)
- **Purpose**: Post-workout completion summary
- **Features**:
  - Large checkmark success icon
  - "Workout Complete!" title
  - Congratulatory message
  - Stats row (Duration, Exercises, Total kg)
  - Exercise list with sets and reps
  - Personal records highlight (if any)
  - "Done" button to return home

---

## Tracking Module

### 19. Log Weight (`/log/weight.tsx`)
- **Purpose**: Record body weight
- **Features**:
  - Large weight input with kg unit
  - Date picker
  - Optional notes field
  - Recent entries list showing:
    - Weight value
    - Date
    - Change from previous (+/-)
    - Trend arrows
  - "Save Weight" button
  - Close button

### 20. Body Measurements (`/log/measurements.tsx`)
- **Purpose**: Track body measurements
- **Features**:
  - Date picker
  - Measurement inputs (9 fields):
    - Chest, Waist, Hips
    - Biceps, Thighs, Calves
    - Shoulders, Neck, Body Fat
  - Each with unit label (cm or %)
  - Optional notes field
  - Info tip about consistency
  - "Save Measurements" button
  - Close button

---

## Settings Module

### 21. Main Settings (`/settings/index.tsx`)
- **Purpose**: App configuration
- **Features**:
  - Units section:
    - Weight unit toggle (kg/lbs)
    - Height unit toggle (cm/ft)
  - Notifications:
    - Push notifications toggle
  - Data & Privacy menu:
    - Export Data
    - Privacy Policy
    - Terms of Service
  - Support menu:
    - Help Center
    - Contact Us
    - Rate App
  - Danger Zone:
    - Clear All Data
    - Delete Account
  - Version and copyright info
  - Back button

### 22. Edit Profile (`/settings/edit-profile.tsx`)
- **Purpose**: Update user information
- **Features**:
  - Avatar with "Change Photo" option
  - Name input
  - Email input
  - Gender chips
  - Date of birth input
  - Height input
  - Weight input
  - "Save Changes" button
  - Save link in header
  - Back button

### 23. Goals & Preferences (`/settings/goals.tsx`)
- **Purpose**: Modify fitness goals
- **Features**:
  - Primary goal chips (6 options)
  - Target weight input (optional)
  - Experience level cards
  - Weekly workout frequency chips
  - "Save Changes" button
  - Save link in header
  - Back button

### 24. Workout Reminders (`/settings/reminders.tsx`)
- **Purpose**: Manage workout notifications
- **Features**:
  - Add reminder button (top right)
  - Reminder cards showing:
    - Reminder title
    - Time
    - Day selection (Mon-Sun chips)
    - Enable/disable toggle
    - Edit button
  - Empty state when no reminders
  - "Add New Reminder" button
  - Back button

---

## Screen Count Summary

- **Auth Module**: 5 screens
- **User Setup**: 2 screens
- **Main Tabs**: 5 screens
- **Workouts Module**: 6 screens
- **Tracking Module**: 2 screens
- **Settings Module**: 4 screens

**Total: 24 unique screens**

---

## Design Principles Applied

1. **Minimalism**: Clean layouts with ample white space
2. **Black & White**: No colors except grays for hierarchy
3. **Typography Hierarchy**: Clear size and weight differences
4. **Consistency**: Reusable components throughout
5. **Touch Targets**: All interactive elements ≥44px
6. **Feedback**: Loading states, disabled states, active states
7. **Navigation**: Clear back buttons and navigation context
8. **Data Entry**: Appropriate keyboards and input validation
9. **Empty States**: Helpful messages when no data exists
10. **Progressive Disclosure**: Show details only when needed

---

## Common UI Patterns

### Cards
- Used for grouping related information
- Outlined variant for most content
- Elevated variant for emphasis (stats, highlights)

### Lists
- Consistent spacing between items
- Clear tap targets
- Chevron icons for navigation
- Secondary text for metadata

### Forms
- Labels above inputs
- Error messages below inputs
- Optional helper text
- Clear button states

### Navigation
- Tab bar with icons and labels
- Stack navigation with back buttons
- Modal presentation for focused tasks
- Clear close/cancel options

### Data Display
- Stats in grid layouts
- Progress bars for goals
- Lists for historical data
- Empty states with guidance

