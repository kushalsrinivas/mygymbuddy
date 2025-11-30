# 🚀 Quick Start Guide - MyGymBuddy

## First Time Setup

### 1. Install & Run
```bash
# Navigate to project
cd /Users/kushalsrinivas/apps/mygymbuddy

# Install dependencies
npm install

# Start the app
npm start

# Choose your platform
# Press 'i' for iOS simulator
# Press 'a' for Android emulator
# Press 'w' for web browser
```

### 2. App Flow
The app will guide you through:
1. **Splash Screen** → Shows app branding
2. **Onboarding** → 3 slides introducing features (can skip)
3. **Login/Sign Up** → Create account or sign in
4. **Profile Setup** → Basic info (name, gender, height, weight)
5. **Goals Setup** → Fitness goals and experience level
6. **Main App** → You're ready to start tracking!

## 🏋️ Logging Your First Workout

### Option 1: Quick Start
1. Open the app → Go to **Workouts** tab
2. Tap **"Start Empty Workout"**
3. Tap **"Add Exercise"** → Search for exercise (e.g., "Bench Press")
4. Tap on exercise to add it
5. Fill in weight and reps for each set
6. Tap checkmark circle when set is complete
7. Tap **"Finish Workout"** when done
8. View your workout summary!

### Option 2: Use Template
1. Go to **Workouts** tab
2. Find a workout template (e.g., "Upper Body Power")
3. Tap the play button ▶️ on the right
4. Complete sets as described above

## 📊 Tracking Progress

### Log Weight
1. Go to **Log** tab
2. Tap **"Log Weight"**
3. Enter your current weight
4. Add optional notes
5. Tap **"Save Weight"**

### Log Body Measurements
1. Go to **Log** tab
2. Tap **"Body Measurements"**
3. Fill in measurements you want to track
4. Tap **"Save Measurements"**

### View Progress
1. Go to **Progress** tab
2. See your stats overview
3. Filter by time period (Week, Month, 3 Months, Year)
4. Check personal records
5. View muscle group frequency

## 🎯 Setting Goals

### Initial Setup
During onboarding, you'll set:
- Primary goal (e.g., Build Muscle)
- Experience level (Beginner to Expert)
- Weekly workout frequency (2-6 days)

### Update Goals Later
1. Go to **Profile** tab
2. Tap **"Goals & Preferences"**
3. Update your selections
4. Tap **"Save"** in top right

## 🔔 Setting Workout Reminders

1. Go to **Profile** tab
2. Tap **"Workout Reminders"**
3. Tap **+** button (top right)
4. Set reminder name, time, and days
5. Toggle to enable/disable

## 💪 Using the Exercise Library

### Browse Exercises
1. Go to **Workouts** tab
2. Tap **"Browse All Exercises"**
3. Use search bar or filters by muscle group
4. Tap any exercise to view details

### Exercise Details Include:
- Step-by-step instructions
- Primary and secondary muscles
- Equipment needed
- Difficulty level
- Category (strength, cardio, etc.)

## 📱 Key Features by Tab

### 🏠 Home Tab
**Your Dashboard**
- Current streak and stats
- Quick actions (Start Workout, Log Weight)
- Recent workouts
- Weekly goal progress

**Quick Tips:**
- Tap recent workouts to view details
- Use quick action cards for fast logging

### 💪 Workouts Tab
**Workout Management**
- Start empty workout
- Use templates
- Browse exercise library
- View history

**Quick Tips:**
- Play button (▶️) starts workout immediately
- Create custom templates with "+" button
- History shows all past sessions

### 📝 Log Tab
**Quick Logging**
- Log workout
- Log weight
- Log measurements
- Recent logs

**Quick Tips:**
- Center tab for fastest access
- See recent entries at bottom
- Each card is a shortcut to logging screen

### 📊 Progress Tab
**Analytics Dashboard**
- Stats overview
- Weight tracking
- Personal records
- Muscle frequency

**Quick Tips:**
- Change time periods to see trends
- Personal records auto-update
- Check muscle group balance

### 👤 Profile Tab
**Settings & Info**
- Profile information
- Body stats
- Settings access
- Account management

**Quick Tips:**
- Edit profile to update info
- Settings for units and notifications
- Reminders for workout consistency

## 🎨 Understanding the UI

### Card Types
- **Outlined Cards**: Regular content (white with black border)
- **Elevated Cards**: Important info (subtle shadow)
- **Surface Cards**: Highlighted items (light gray background)

### Button Variants
- **Primary (Black)**: Main actions
- **Outline (White with border)**: Secondary actions
- **Ghost (No border)**: Tertiary actions

### Icons Meaning
- ✓ Checkmark: Completed
- ▶️ Play: Start action
- + Plus: Add new
- ← Back: Previous screen
- ✕ Close: Cancel/dismiss
- ⋯ Menu: More options
- → Chevron: Navigate to detail

## 🔄 Common Workflows

### Daily Workout Routine
1. Open app → **Workouts** tab
2. Start workout (empty or template)
3. Add exercises → Complete sets
4. Finish workout → View summary
5. Check progress in **Progress** tab

### Weekly Check-in
1. **Log** tab → Log weight
2. Optional: Log measurements
3. **Progress** tab → Review stats
4. **Profile** tab → Check streak

### Monthly Review
1. **Progress** tab → Change filter to "Month"
2. Review stats overview
3. Check personal records
4. Adjust goals if needed (**Profile** → **Goals & Preferences**)

## ⚙️ Customization Options

### Units
**Settings** → **Units**
- Weight: kg or lbs
- Height: cm or ft

### Notifications
**Settings** → **Notifications**
- Toggle push notifications
- Set workout reminders

### Personal Info
**Profile** → **Edit Profile**
- Update name, email
- Change height/weight
- Update gender and DOB

## 🐛 Troubleshooting

### App won't start?
```bash
# Clear cache and restart
npm run reset-project
npm start
```

### Exercise library not showing?
- Check `constants/excercise.ts` file exists
- Should contain 22,000+ exercises

### Styling looks off?
- Ensure you're using the latest code
- Check `constants/theme.ts` is imported correctly

### Navigation issues?
- Make sure all route files have correct exports
- Check `_layout.tsx` files in each directory

## 📚 Next Steps

1. **Complete your first workout** to get familiar with tracking
2. **Set up reminders** to build consistency
3. **Log weight regularly** to see progress
4. **Browse exercise library** to discover new exercises
5. **Check progress weekly** to stay motivated

## 💡 Pro Tips

1. **Log workouts immediately** - Don't wait until later
2. **Take progress photos** - Visual progress is powerful (coming soon)
3. **Rest days matter** - Track those too
4. **Consistency > Perfection** - Small progress daily
5. **Review personal records** - Celebrate your wins
6. **Balance muscle groups** - Check frequency chart
7. **Update goals quarterly** - Adapt as you progress
8. **Use templates** - Save time on repeat workouts

## 🎯 30-Day Challenge

**Week 1: Setup & Learn**
- Complete profile setup
- Log 3 workouts
- Explore exercise library
- Set up reminders

**Week 2: Build Routine**
- Create your first custom workout
- Log weight twice
- Track at least 4 workouts
- Review progress tab

**Week 3: Consistency**
- Hit 7-day streak
- Try 5+ different exercises
- Log measurements
- Check personal records

**Week 4: Optimization**
- Review muscle group balance
- Adjust workout templates
- Set new goals
- Review monthly progress

## 🆘 Need Help?

- **Documentation**: Check PROJECT_STRUCTURE.md and SCREENS_OVERVIEW.md
- **Code Issues**: Review linter errors with proper file paths
- **Questions**: Leave comments in code for clarification

---

**You're all set! Start your fitness journey today! 💪**

