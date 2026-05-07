import React, { useEffect } from 'react';
import { View, Text, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '../theme';
import { styles } from './XPBar.styles';
import { t } from '../locales/pt-BR';

interface XPBarProps {
  progress: number;  // 0–1
  xp: number;
  xpMax?: number;
  level: number;
  style?: ViewStyle;
  light?: boolean;
}

export function XPBar({ progress, xp, xpMax = 100, level, style, light = false }: XPBarProps) {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(Math.min(progress, 1), {
      duration: 600,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${width.value * 100}%`,
  }));

  const textColor = light ? Colors.bgCard : Colors.ink;
  const mutedColor = light ? 'rgba(255,255,255,0.65)' : '#666';

  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        <Text style={[styles.level, { color: textColor }]}>{t.xpBar.level(level)}</Text>
        <Text style={[styles.xpText, { color: mutedColor }]}>
          {xp} / {xpMax} XP
        </Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, barStyle]} />
      </View>
    </View>
  );
}

