/**
 * Navigation types for the application
 * Using the latest React Navigation v7 type patterns
 */
export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
  Home: undefined;
  Habits: undefined;
  HabitDetails: { habitId: string };
  AddHabit: undefined;
  EditHabit: { habitId: string };
  Chat: undefined;
  Profile: undefined;
  Statistics: undefined;
  Rewards: undefined;
  Settings: undefined;
  Notifications: undefined;
};

/**
 * Type declaration to extend the React Navigation types
 */
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

/**
 * User type definition
 */
export interface User {
  id: string;
  name: string;
  streakCount: number;
  virtualCurrency: number;
  joinedDate: string;
  lastActive: string;
}

/**
 * Habit categories offered by the habit form and filter chips.
 */
export type HabitCategory =
  | 'work'
  | 'fitness'
  | 'mindfulness'
  | 'learning'
  | 'social'
  | 'health'
  | 'creativity'
  | 'custom';

/**
 * Habit type definition.
 *
 * Field shapes match what the screens and AIPartnerService actually read
 * (frequency is a single string such as 'daily', streaks are tracked as
 * streakCount/longestStreak).
 */
export interface Habit {
  id: string;
  title: string;
  description: string;
  category: HabitCategory;
  frequency: string;
  reminderTime?: string;
  startDate: string;
  streakCount: number;
  longestStreak: number;
  active: boolean;
  color?: string;
  createdAt: string;
  updatedAt: string;
  completedDates: string[];
}

/**
 * A single daily check-in recorded when a habit is completed.
 */
export interface CheckIn {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  createdAt: string;
}

/**
 * Messages produced by AIPartnerService.
 */
export type AIMessageType =
  | 'encouragement'
  | 'feedback'
  | 'reminder'
  | 'celebration'
  | 'challenge';

export interface AIMessage {
  id: string;
  content: string;
  timestamp: string;
  type: AIMessageType;
  read: boolean;
  relatedHabitId?: string;
}

export interface UserMessage {
  id: string;
  content: string;
  timestamp: string;
  read: boolean;
}

/**
 * Chat history held in context (ChatScreen falls back to a welcome
 * message when there is none yet).
 */
export interface Conversation {
  messages: (AIMessage | UserMessage)[];
}

/**
 * App preferences edited from ProfileScreen/SettingsScreen.
 */
export interface Settings {
  theme: 'light' | 'dark';
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  reminderTime: string;
}

/**
 * A purchasable reward shown on RewardsScreen.
 */
export interface Reward {
  id: string;
  title: string;
  description: string;
  cost: number;
  icon: string;
  unlocked: boolean;
  claimed: boolean;
  unlockedAt?: string;
  category: string;
}