import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { styles } from './AnswerCard.styles';
type AnswerCardState = 'idle' | 'correct' | 'wrong' | 'timeout';

interface AnswerCardProps {
  value: string | number;
  onPress: () => void;
  state: AnswerCardState;
  isCorrectAnswer: boolean;
  disabled: boolean;
  keyLabel?: string;
  eliminated?: boolean;
}

export function AnswerCard({ value, onPress, state, isCorrectAnswer, disabled, keyLabel, eliminated }: AnswerCardProps) {
  const scale = useSharedValue(1);

  const isHighlighted =
    (state === 'correct' && isCorrectAnswer) ||
    (state === 'wrong' && isCorrectAnswer);
  const isWrongPick = state === 'wrong' && !isCorrectAnswer && disabled;

  useEffect(() => {
    if (state === 'correct' && isCorrectAnswer) {
      scale.value = withSequence(
        withTiming(1.08, { duration: 100 }),
        withTiming(1, { duration: 150 }),
      );
    }
    if (state === 'wrong' && !isCorrectAnswer && disabled) {
      scale.value = withSequence(
        withTiming(0.94, { duration: 80 }),
        withTiming(1, { duration: 120 }),
      );
    }
  }, [state]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  let bg = '#fff';
  let borderColor = '#E8E2F0';
  let shadowColor = '#D4CCE0';
  let numColor = '#2A1F3D';
  let keyColor = '#9085A8';

  if (eliminated) {
    bg = '#F5F3F9';
    borderColor = '#D4CCE0';
    shadowColor = '#D4CCE0';
    numColor = '#C5BBDA';
    keyColor = '#C5BBDA';
  } else if (isHighlighted) {
    bg = '#D9F2E5';
    borderColor = '#2EAB7C';
    shadowColor = '#2EAB7C';
    numColor = '#1F8A60';
    keyColor = '#1F8A60';
  } else if (isWrongPick) {
    bg = '#FCEBEB';
    borderColor = '#E24B4A';
    shadowColor = '#E24B4A';
    numColor = '#E24B4A';
    keyColor = '#E24B4A';
  }

  return (
    <Animated.View style={[styles.wrap, animStyle]}>
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={[
          styles.card,
          {
            backgroundColor: bg,
            borderColor,
            shadowColor,
          },
          disabled && state === 'idle' && styles.cardDimmed,
        ]}
      >
        <Text
          style={[styles.number, { color: numColor }]}
          adjustsFontSizeToFit
          minimumFontScale={0.7}
          numberOfLines={3}
        >
          {value}
        </Text>
        {keyLabel && (
          <Text style={[styles.keyLabel, { color: keyColor }]}>{keyLabel}</Text>
        )}
        {isHighlighted && (
          <Text style={styles.checkMark}>✓</Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

