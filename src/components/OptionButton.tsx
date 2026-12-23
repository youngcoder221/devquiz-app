import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';

const LETTERS = ['A', 'B', 'C', 'D'];

interface OptionButtonProps {
  index: number;
  label: string;
  isSelected: boolean;
  isCorrect: boolean;
  hasAnswered: boolean;
  onPress: () => void;
}

export function OptionButton({
  index,
  label,
  isSelected,
  isCorrect,
  hasAnswered,
  onPress,
}: OptionButtonProps) {
  // Détermine les couleurs selon l'état de la réponse
  let borderColor: string = COLORS.surfaceLight;
  let backgroundColor: string = COLORS.surface;
  let badgeColor: string = COLORS.surfaceLight;
  let iconName: 'checkmark-circle' | 'close-circle' | null = null;
  let iconColor: string = COLORS.text;

  if (hasAnswered) {
    if (isCorrect) {
      borderColor = COLORS.success;
      backgroundColor = `${COLORS.success}18`;
      badgeColor = COLORS.success;
      iconName = 'checkmark-circle';
      iconColor = COLORS.success;
    } else if (isSelected) {
      borderColor = COLORS.error;
      backgroundColor = `${COLORS.error}18`;
      badgeColor = COLORS.error;
      iconName = 'close-circle';
      iconColor = COLORS.error;
    }
  }

  return (
    <Pressable
      disabled={hasAnswered}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { borderColor, backgroundColor },
        !hasAnswered && pressed && styles.pressed,
      ]}
    >
      <View style={[styles.badge, { backgroundColor: badgeColor }]}>
        <Text style={styles.badgeText}>{LETTERS[index] ?? '?'}</Text>
      </View>

      <Text style={styles.label}>{label}</Text>

      {iconName && (
        <Ionicons name={iconName} size={22} color={iconColor} style={styles.icon} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    marginBottom: 12,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  badge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  badgeText: {
    color: COLORS.text,
    fontWeight: '800',
    fontSize: 14,
  },
  label: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '500',
  },
  icon: {
    marginLeft: 8,
  },
});