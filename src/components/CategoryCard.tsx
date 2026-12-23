import { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Category } from '@/types/quiz';
import { COLORS } from '@/constants/theme';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

interface CategoryCardProps {
  category: Category;
  questionCount: number;
  bestScore?: number;
  onPress: () => void;
}

export function CategoryCard({
  category,
  questionCount,
  bestScore,
  onPress,
}: CategoryCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View
        style={[
          styles.iconBox,
          { backgroundColor: `${category.color}20`, borderColor: `${category.color}50` },
        ]}
      >
        <Ionicons
          name={category.icon as IoniconName}
          size={28}
          color={category.color}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>{category.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {category.description}
        </Text>

        <View style={styles.metaRow}>
          <Text style={[styles.count, { color: category.color }]}>
            {questionCount} questions
          </Text>

          {bestScore !== undefined && (
            <View style={styles.recordBadge}>
              <Ionicons name="trophy" size={12} color={COLORS.warning} />
              <Text style={styles.recordText}>
                Record : {bestScore}/{questionCount}
              </Text>
            </View>
          )}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    marginRight: 14,
  },
  info: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 18,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  count: {
    fontSize: 12,
    fontWeight: '700',
  },
  recordBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${COLORS.warning}18`,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  recordText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.warning,
  },
});