import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, QUESTIONS, getQuestionsByCategory } from '@/data/quizData';
import { CategoryCard } from '@/components/CategoryCard';
import { BestScores, getBestScores, resetBestScores } from '@/utils/storage';
import { COLORS } from '@/constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  const [bestScores, setBestScores] = useState<BestScores>({});

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      getBestScores().then((scores) => {
        if (isActive) setBestScores(scores);
      });
      return () => {
        isActive = false;
      };
    }, [])
  );

  const totalScore = Object.values(bestScores).reduce((sum, val) => sum + val, 0);

  function handleResetScores() {
    Alert.alert(
      'Réinitialiser les scores',
      'Veux-tu vraiment effacer tous tes meilleurs scores ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Effacer',
          style: 'destructive',
          onPress: async () => {
            await resetBestScores();
            setBestScores({});
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.logoRow}>
              <Text style={styles.logo}>{'<DevQuiz />'}</Text>

              {totalScore > 0 && (
                <Pressable onPress={handleResetScores} style={styles.resetButton}>
                  <Ionicons name="trash-outline" size={14} color={COLORS.textMuted} />
                  <Text style={styles.resetText}>Réinitialiser</Text>
                </Pressable>
              )}
            </View>

            <Text style={styles.title}>Choisis ton thème</Text>
            <Text style={styles.subtitle}>
              {CATEGORIES.length} catégories • {QUESTIONS.length} questions pour progresser
            </Text>

            {totalScore > 0 && (
              <View style={styles.globalScoreCard}>
                <Ionicons name="trophy" size={18} color={COLORS.warning} />
                <Text style={styles.globalScoreText}>
                  Score global cumulé :{' '}
                  <Text style={styles.globalScoreHighlight}>
                    {totalScore} / {QUESTIONS.length}
                  </Text>
                </Text>
              </View>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            questionCount={getQuestionsByCategory(item.id).length}
            bestScore={bestScores[item.id]}
            onPress={() =>
              router.push({
                pathname: '/quiz/[categoryId]',
                params: { categoryId: item.id },
              })
            }
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 22,
  },
  logoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  logo: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  resetText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
  globalScoreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginTop: 14,
  },
  globalScoreText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  globalScoreHighlight: {
    color: COLORS.text,
    fontWeight: '800',
  },
});