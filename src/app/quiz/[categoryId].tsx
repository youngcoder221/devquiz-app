import { saveBestScore } from '@/utils/storage';
import { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { OptionButton } from '@/components/OptionButton';
import { getCategoryById, getQuestionsByCategory } from '@/data/quizData';
import { COLORS } from '@/constants/theme';

export default function QuizScreen() {
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  const router = useRouter();

  const category = getCategoryById(categoryId);
  const questions = getQuestionsByCategory(categoryId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const currentQuestion = questions[currentIndex];

  // Sécurité si la catégorie est introuvable
  if (!category || questions.length === 0 || !currentQuestion) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerBox}>
          <Text style={styles.errorText}>Aucune question trouvée pour ce thème.</Text>
          <Pressable style={styles.primaryButton} onPress={() => router.back()}>
            <Text style={styles.primaryButtonText}>Retour à l’accueil</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const hasAnswered = selectedIndex !== null;
  const isCorrectAnswer = selectedIndex === currentQuestion.correctIndex;
  const isLastQuestion = currentIndex === questions.length - 1;
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  function handleSelectOption(index: number) {
    if (hasAnswered) return;
    setSelectedIndex(index);
    if (index === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  }

  async function handleNext() {
  if (isLastQuestion) {
    if (category) {
      const newRecord = await saveBestScore(category.id, score);
      setIsNewRecord(newRecord);
    }
    setIsFinished(true);
  } else {
    setCurrentIndex((prev) => prev + 1);
    setSelectedIndex(null);
  }
}

function handleRestart() {
  setCurrentIndex(0);
  setSelectedIndex(null);
  setScore(0);
  setIsNewRecord(false);
  setIsFinished(false);
}

  // Écran de fin temporaire (qu'on améliorera avec sauvegarde à l'Étape 6)
  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <Stack.Screen options={{ title: `Résultat • ${category.title}` }} />
        <View style={styles.centerBox}>
          <Ionicons
            name={percentage >= 60 ? 'trophy' : 'refresh-circle'}
            size={64}
            color={percentage >= 60 ? COLORS.warning : COLORS.primary}
            style={{ marginBottom: 16 }}
          />
          {isNewRecord && (
          <View style={styles.newRecordBadge}>
            <Ionicons name="sparkles" size={14} color={COLORS.background} />
            <Text style={styles.newRecordText}>Nouveau record !</Text>
          </View>
        )}
          <Text style={styles.resultTitle}>Quiz terminé !</Text>
          <Text style={styles.resultScore}>
            {score} / {questions.length} ({percentage}%)
          </Text>
          <Text style={styles.resultMessage}>
            {percentage >= 80
              ? 'Excellent niveau ! Tu maîtrises vraiment ce sujet.'
              : percentage >= 60
                ? 'Bien joué ! Encore un petit effort pour le sans-faute.'
                : 'Continue à pratiquer, tu vas vite progresser !'}
          </Text>

          <View style={styles.resultActions}>
            <Pressable style={styles.primaryButton} onPress={handleRestart}>
              <Text style={styles.primaryButtonText}>Rejouer ce thème</Text>
            </Pressable>

            <Pressable style={styles.secondaryButton} onPress={() => router.back()}>
              <Text style={styles.secondaryButtonText}>Choisir un autre thème</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: category.title }} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Barre de progression et score */}
        <View style={styles.topRow}>
          <Text style={styles.progressText}>
            Question {currentIndex + 1} / {questions.length}
          </Text>
          <View style={styles.difficultyBadge}>
            <Text style={styles.difficultyText}>{currentQuestion.difficulty}</Text>
          </View>
          <Text style={styles.scoreText}>Score : {score}</Text>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${progressPercent}%`, backgroundColor: category.color },
            ]}
          />
        </View>

        {/* Énoncé de la question */}
        <Text style={styles.questionText}>{currentQuestion.question}</Text>

        {/* Bloc de code optionnel */}
        {currentQuestion.codeSnippet && (
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>{currentQuestion.codeSnippet}</Text>
          </View>
        )}

        {/* Liste des 4 options */}
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => (
            <OptionButton
              key={index}
              index={index}
              label={option}
              isSelected={selectedIndex === index}
              isCorrect={index === currentQuestion.correctIndex}
              hasAnswered={hasAnswered}
              onPress={() => handleSelectOption(index)}
            />
          ))}
        </View>

        {/* Explication + bouton Suivant après avoir répondu */}
        {hasAnswered && (
          <View
            style={[
              styles.explanationBox,
              {
                borderColor: isCorrectAnswer ? COLORS.success : COLORS.error,
              },
            ]}
          >
            <Text
              style={[
                styles.explanationHeader,
                { color: isCorrectAnswer ? COLORS.success : COLORS.error },
              ]}
            >
              {isCorrectAnswer ? 'Bonne réponse !' : 'Pas tout à fait...'}
            </Text>
            <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>

            <Pressable style={styles.primaryButton} onPress={handleNext}>
              <Text style={styles.primaryButtonText}>
                {isLastQuestion ? 'Voir le résultat' : 'Question suivante'}
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  difficultyBadge: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
  },
  difficultyText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  scoreText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
  },
  progressTrack: {
    height: 6,
    backgroundColor: COLORS.surface,
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 24,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  questionText: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 28,
    marginBottom: 18,
  },
  codeBlock: {
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  codeText: {
    color: '#E2E8F0',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 13,
    lineHeight: 20,
  },
  optionsContainer: {
    marginBottom: 10,
  },
  explanationBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    marginTop: 8,
  },
  explanationHeader: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  explanationText: {
    color: COLORS.textMuted,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: COLORS.background,
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  errorText: {
    color: COLORS.text,
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  resultTitle: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  resultScore: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 12,
  },
  resultMessage: {
    color: COLORS.textMuted,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  resultActions: {
    width: '100%',
    gap: 12,
  },
  newRecordBadge: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
  backgroundColor: COLORS.warning,
  paddingHorizontal: 14,
  paddingVertical: 6,
  borderRadius: 999,
  marginBottom: 12,
},
newRecordText: {
  color: COLORS.background,
  fontSize: 13,
  fontWeight: '800',
},
});