import AsyncStorage from '@react-native-async-storage/async-storage';

const BEST_SCORES_KEY = 'devquiz_best_scores';

export type BestScores = Record<string, number>;

export async function getBestScores(): Promise<BestScores> {
  try {
    const raw = await AsyncStorage.getItem(BEST_SCORES_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as BestScores;
  } catch {
    return {};
  }
}

export async function saveBestScore(
  categoryId: string,
  score: number
): Promise<boolean> {
  try {
    const currentScores = await getBestScores();
    const previousBest = currentScores[categoryId] ?? 0;

    if (score > previousBest) {
      const updatedScores: BestScores = {
        ...currentScores,
        [categoryId]: score,
      };
      await AsyncStorage.setItem(BEST_SCORES_KEY, JSON.stringify(updatedScores));
      return true; // Nouveau record battu !
    }

    return false;
  } catch {
    return false;
  }
}

export async function resetBestScores(): Promise<void> {
  try {
    await AsyncStorage.removeItem(BEST_SCORES_KEY);
  } catch {
    // Ignore les erreurs de suppression
  }
}