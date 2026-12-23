import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCategoryById, getQuestionsByCategory } from '@/data/quizData';
import { COLORS } from '@/constants/theme';

export default function QuizPlaceholderScreen() {
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  const router = useRouter();

  const category = getCategoryById(categoryId);
  const questions = getQuestionsByCategory(categoryId);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: category ? category.title : 'Quiz' }} />

      <View style={styles.content}>
        <Text style={styles.title}>{category?.title ?? 'Thème inconnu'}</Text>
        <Text style={styles.subtitle}>
          {questions.length} questions prêtes pour ce thème.
        </Text>
        <Text style={styles.hint}>
          (On construit le vrai jeu interactif à l’Étape 5 !)
        </Text>

        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Retour aux thèmes</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 8,
  },
  hint: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: 28,
    textAlign: 'center',
  },
  button: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  buttonText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 15,
  },
});