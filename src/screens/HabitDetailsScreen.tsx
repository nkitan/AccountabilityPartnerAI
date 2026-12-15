import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { useTheme, Text, Title, Button } from 'react-native-paper';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAppContext } from '../context/AppContext';

type HabitDetailsRouteProp = RouteProp<RootStackParamList, 'HabitDetails'>;
type HabitDetailsNavigationProp = NativeStackNavigationProp<RootStackParamList, 'HabitDetails'>;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

const HabitDetailsScreen: React.FC = () => {
  const theme = useTheme();
  const route = useRoute<HabitDetailsRouteProp>();
  const navigation = useNavigation<HabitDetailsNavigationProp>();
  const { habits } = useAppContext();

  const { habitId } = route.params;
  const habit = habits.find(h => h.id === habitId);

  if (!habit) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={{ color: theme.colors.text }}>Habit not found</Text>
        <Button
          mode="contained"
          onPress={() => navigation.goBack()}
          style={{ marginTop: 20, backgroundColor: theme.colors.primary }}
        >
          Go Back
        </Button>
      </View>
    );
  }

  const details: { label: string; value: string }[] = [
    { label: 'Category', value: habit.category.charAt(0).toUpperCase() + habit.category.slice(1) },
    { label: 'Frequency', value: habit.frequency.charAt(0).toUpperCase() + habit.frequency.slice(1) },
    { label: 'Status', value: habit.active ? 'Active' : 'Paused' },
    { label: 'Start date', value: formatDate(habit.startDate) },
    { label: 'Current streak', value: `${habit.streakCount} day${habit.streakCount === 1 ? '' : 's'}` },
    { label: 'Longest streak', value: `${habit.longestStreak} day${habit.longestStreak === 1 ? '' : 's'}` },
    { label: 'Total completions', value: `${habit.completedDates.length}` },
    { label: 'Created', value: formatDate(habit.createdAt) },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Title style={[styles.title, { color: theme.colors.text }]}>
        {habit.title}
      </Title>

      {!!habit.description && (
        <Text style={[styles.description, { color: theme.colors.text }]}>
          {habit.description}
        </Text>
      )}

      <View style={[styles.detailsCard, { backgroundColor: theme.colors.surface }]}>
        {details.map((detail, index) => (
          <View
            key={detail.label}
            style={[
              styles.detailRow,
              index < details.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: theme.colors.outline,
              },
            ]}
          >
            <Text style={[styles.detailLabel, { color: theme.colors.placeholder }]}>
              {detail.label}
            </Text>
            <Text style={[styles.detailValue, { color: theme.colors.text }]}>
              {detail.value}
            </Text>
          </View>
        ))}
      </View>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('EditHabit', { habitId })}
        style={[styles.button, { backgroundColor: theme.colors.primary }]}
      >
        Edit Habit
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    marginBottom: 24,
  },
  detailsCard: {
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  detailLabel: {
    fontSize: 14,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  button: {
    paddingHorizontal: 16,
  },
});

export default HabitDetailsScreen;
