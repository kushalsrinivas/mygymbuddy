// Exercise Types
export interface Exercise {
  id: string;
  name: string;
  force: 'pull' | 'push' | 'static' | null;
  level: 'beginner' | 'intermediate' | 'expert';
  mechanic: 'compound' | 'isolation' | null;
  equipment: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  instructions: string[];
  category: 'strength' | 'stretching' | 'plyometrics' | 'strongman' | 'powerlifting' | 'cardio' | 'olympic weightlifting';
  images: string[];
}

// Workout Types
export interface WorkoutExercise {
  exerciseId: string;
  exerciseName: string;
  sets: ExerciseSet[];
  notes?: string;
  restTime?: number; // in seconds
}

export interface ExerciseSet {
  id: string;
  setNumber: number;
  reps?: number;
  weight?: number;
  duration?: number; // in seconds
  distance?: number; // in meters/km
  completed: boolean;
  notes?: string;
}

export interface Workout {
  id: string;
  name: string;
  description?: string;
  exercises: WorkoutExercise[];
  createdAt: Date;
  updatedAt: Date;
  isTemplate: boolean;
}

// Workout Session (actual logged workout)
export interface WorkoutSession {
  id: string;
  workoutId: string;
  workoutName: string;
  startTime: Date;
  endTime?: Date;
  duration?: number; // in minutes
  exercises: WorkoutExercise[];
  notes?: string;
  bodyWeight?: number;
  mood?: 'great' | 'good' | 'okay' | 'tired' | 'exhausted';
  completed: boolean;
}

// User Profile Types
export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  height?: number; // in cm
  currentWeight?: number; // in kg
  createdAt: Date;
  updatedAt: Date;
}

// Goals & Preferences
export interface UserGoals {
  primaryGoal: 'lose_weight' | 'build_muscle' | 'gain_strength' | 'improve_endurance' | 'general_fitness' | 'athletic_performance';
  targetWeight?: number;
  weeklyWorkoutGoal: number; // number of workouts per week
  experienceLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  preferredWorkoutDuration: number; // in minutes
  preferredWorkoutDays?: string[]; // ['monday', 'wednesday', 'friday']
}

export interface UserPreferences {
  weightUnit: 'kg' | 'lbs';
  heightUnit: 'cm' | 'ft';
  distanceUnit: 'km' | 'mi';
  theme: 'light' | 'dark';
  notifications: {
    workoutReminders: boolean;
    progressUpdates: boolean;
    motivationalMessages: boolean;
  };
  privacy: {
    showProfile: boolean;
    shareWorkouts: boolean;
  };
}

// Body Measurements
export interface BodyMeasurement {
  id: string;
  date: Date;
  weight?: number;
  bodyFat?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  biceps?: number;
  thighs?: number;
  calves?: number;
  shoulders?: number;
  neck?: number;
  photos?: string[];
  notes?: string;
}

// Progress Analytics
export interface ProgressStats {
  totalWorkouts: number;
  totalDuration: number; // in minutes
  totalVolume: number; // total weight lifted (kg)
  currentStreak: number; // days
  longestStreak: number; // days
  favoriteExercises: {
    exerciseId: string;
    exerciseName: string;
    count: number;
  }[];
  muscleGroupFrequency: {
    muscleGroup: string;
    count: number;
  }[];
  personalRecords: PersonalRecord[];
}

export interface PersonalRecord {
  id: string;
  exerciseId: string;
  exerciseName: string;
  type: 'max_weight' | 'max_reps' | 'max_volume' | 'longest_duration';
  value: number;
  date: Date;
  workoutSessionId: string;
}

// Reminders
export interface WorkoutReminder {
  id: string;
  title: string;
  day: string; // 'monday', 'tuesday', etc.
  time: string; // '08:00'
  enabled: boolean;
  workoutId?: string;
}

// Active Workout State
export interface ActiveWorkoutState {
  session: WorkoutSession;
  currentExerciseIndex: number;
  isResting: boolean;
  restTimeRemaining?: number;
  isPaused: boolean;
}

