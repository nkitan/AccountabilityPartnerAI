import React, { useState } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { useTheme, Text, Title, Button, TextInput, Chip } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Habit, HabitCategory } from '../types';
import { useAppContext } from '../context/AppContext';
import { v4 as uuidv4 } from 'uuid';

type AddHabitNavigationProp = NativeStackNavigationProp<RootStackParamList, 'AddHabit'>;

const CATEGORIES: HabitCategory[] = [
  'work', 'fitness', 'mindfulness', 'learning', 'social', 'health', 'creativity', 'custom',
];

const FREQUENCIES = ['daily', 'weekly', 'monthly'] as const;

const AddHabitScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<AddHabitNavigationProp>();
  const { addHabit } = useAppContext();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<HabitCategory>('health');
  const [frequency, setFrequency] = useState<string>('daily');
  const [titleError, setTitleError] = useState(false);

  const handleSubmit = () => {
    if (!title.trim()) {
      setTitleError(true);
      return;
    }

    const now = new Date().toISOString();
    const newHabit: Habit = {
      id: uuidv4(),
      title: title.trim(),
      description: description.trim(),
      category,
      frequency,
      startDate: now,
      streakCount: 0,
      longestStreak: 0,
      completedDates: [],
      active: true,
      createdAt: now,
      updatedAt: now,
    };

    addHabit(newHabit);
    navigation.goBack();
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Title style={[styles.title, { color: theme.colors.text }]}>
        Add New Habit
      </Title>

      <TextInput
        label="Title"
        mode="outlined"
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          if (text.trim()) setTitleError(false);
        }}
        error={titleError}
        style={styles.input}
      />
      {titleError && (
        <Text style={[styles.errorText, { color: theme.colors.error }]}>
          Please enter a title for the habit.
        </Text>
      )}

      <TextInput
        label="Description (optional)"
        mode="outlined"
        value={description}
        onChangeText={setDescription}
        multiline
        style={styles.input}
      />

      <Text style={[styles.label, { color: theme.colors.text }]}>Category</Text>
      <View style={styles.chipRow}>
        {CATEGORIES.map((item) => (
          <Chip
            key={item}
            selected={category === item}
            onPress={() => setCategory(item)}
            style={[
              styles.chip,
              {
                backgroundColor: category === item ? theme.colors.primary : theme.colors.surface,
                borderColor: theme.colors.primary,
              },
            ]}
            textStyle={{ color: category === item ? '#fff' : theme.colors.primary }}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </Chip>
        ))}
      </View>

      <Text style={[styles.label, { color: theme.colors.text }]}>Frequency</Text>
      <View style={styles.chipRow}>
        {FREQUENCIES.map((item) => (
          <Chip
            key={item}
            selected={frequency === item}
            onPress={() => setFrequency(item)}
            style={[
              styles.chip,
              {
                backgroundColor: frequency === item ? theme.colors.primary : theme.colors.surface,
                borderColor: theme.colors.primary,
              },
            ]}
            textStyle={{ color: frequency === item ? '#fff' : theme.colors.primary }}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </Chip>
        ))}
      </View>

      <Button
        mode="contained"
        onPress={handleSubmit}
        disabled={!title.trim()}
        style={[styles.button, { backgroundColor: theme.colors.primary }]}
      >
        Add Habit
      </Button>

      <Button
        mode="outlined"
        onPress={() => navigation.goBack()}
        style={[styles.cancelButton, { borderColor: theme.colors.primary }]}
        labelStyle={{ color: theme.colors.primary }}
      >
        Cancel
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
    marginBottom: 24,
  },
  input: {
    marginBottom: 16,
  },
  errorText: {
    marginBottom: 16,
    marginTop: -8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
  },
  button: {
    paddingHorizontal: 16,
    marginBottom: 16,
    marginTop: 8,
  },
  cancelButton: {
    paddingHorizontal: 16,
  },
});

export default AddHabitScreen;
