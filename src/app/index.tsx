import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { CATEGORIES, QUESTIONS, getQuestionsByCategory } from '@/data/quizData';
import { CategoryCard } from '@/components/CategoryCard';
import { COLORS } from '@/constants/theme';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.logo}>{'<DevQuiz />'}</Text>
            <Text style={styles.title}>Choisis ton thème</Text>
            <Text style={styles.subtitle}>
              {CATEGORIES.length} catégories • {QUESTIONS.length} questions pour progresser chaque jour
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            questionCount={getQuestionsByCategory(item.id).length}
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
    marginBottom: 24,
  },
  logo: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 6,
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
});