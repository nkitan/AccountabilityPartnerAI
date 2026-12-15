import React, { useState } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { useTheme, Text, Title, Button, TextInput, Chip } from 'react-native-paper';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, HabitCategory } from '../types';
import { useAppContext } from '../context/AppContext';

type EditHabitRouteProp = RouteProp<RootStackParamList, 'EditHabit'>;
type EditHabitNavigationProp = NativeStackNavigationProp<RootStackParamList, 'EditHabit'>;

const CATEGORIES: HabitCategory[] = [
  'work', 'fitness', 'mindfulness', 'learning', 'social', 'health', 'creativity', 'custom',
];

const FREQUENCIES = ['daily', 'weekly', 'monthly'] as const;

const EditHabitScreen: React.FC = () => {
  const theme = useTheme();
  const route = useRoute<EditHabitRouteProp>();
  const navigation = useNavigation<EditHabitNavigationProp>();
  const { habits, updateHabit } = useAppContext();

  const { habitId } = route.params;
  const habit = habits.find(h => h.id === habitId);

  // Hooks must run before the not-found early return below, so the form
  // state is seeded from the habit (if any) up front.
  const [title, setTitle] = useState(habit?.title ?? '');
  const [description, setDescription] = useState(habit?.description ?? '');
  const [category, setCategory] = useState<HabitCategory>(habit?.category ?? 'health');
  const [frequency, setFrequency] = useState<string>(habit?.frequency ?? 'daily');
  const [titleError, setTitleError] = useState(false);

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

  const handleSubmit = () => {
    if (!title.trim()) {
      setTitleError(true);
      return;
    }

    updateHabit({
      ...habit,
      title: title.trim(),
      description: description.trim(),
      category,
      frequency,
      updatedAt: new Date().toISOString(),
    });
    navigation.goBack();
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Title style={[styles.title, { color: theme.colors.text }]}>
        Edit Habit: {habit.title}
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
        Save Changes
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

export default EditHabitScreen;
