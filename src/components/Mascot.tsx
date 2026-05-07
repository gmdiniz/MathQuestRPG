import React, { useEffect, useId } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import Svg, {
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
  Path,
  Rect,
  Circle,
  Ellipse,
  G,
  Text as SvgText,
} from 'react-native-svg';

export type MascotMood = 'idle' | 'happy' | 'super' | 'cast' | 'sleep' | 'excited' | 'sad';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
}

function Eye({ cx, cy, mood }: { cx: number; cy: number; mood: MascotMood }) {
  if (mood === 'sleep' || mood === 'sad') {
    return (
      <Path
        d={`M${cx - 3.5} ${cy} q3.5 -2.5 7 0`}
        stroke="#2A1F3D"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
    );
  }
  if (mood === 'super' || mood === 'cast' || mood === 'excited') {
    return (
      <G>
        <Circle cx={cx} cy={cy} r={4.2} fill="#2A1F3D" />
        <Circle cx={cx + 1.2} cy={cy - 1.2} r={1.4} fill="#fff" />
      </G>
    );
  }
  return <Circle cx={cx} cy={cy} r={3.2} fill="#2A1F3D" />;
}

function Mouth({ mood }: { mood: MascotMood }) {
  if (mood === 'super' || mood === 'excited') {
    return (
      <Path d="M58 78 q6 7 12 0" stroke="#2A1F3D" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    );
  }
  if (mood === 'cast') {
    return (
      <Path d="M60 80 q4 -3 8 0" stroke="#2A1F3D" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    );
  }
  if (mood === 'sleep' || mood === 'sad') {
    return (
      <Path d="M60 80 q2 1.5 4 0" stroke="#2A1F3D" strokeWidth="2" fill="none" strokeLinecap="round" />
    );
  }
  return (
    <Path d="M58 78 q6 5 12 0" stroke="#2A1F3D" strokeWidth="2.6" fill="none" strokeLinecap="round" />
  );
}

export function Mascot({ mood = 'idle', size = 56 }: MascotProps) {
  const uid = useId().replace(/:/g, '');
  const hatG = `h${uid}`;
  const capeG = `c${uid}`;
  const orbG = `o${uid}`;

  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    translateY.value = 0;
    scale.value = 1;

    if (mood === 'idle' || mood === 'happy') {
      translateY.value = withRepeat(
        withTiming(-6, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      );
    } else if (mood === 'super' || mood === 'excited') {
      scale.value = withSequence(
        withTiming(1.15, { duration: 150 }),
        withTiming(0.95, { duration: 150 }),
        withTiming(1, { duration: 100 }),
      );
      translateY.value = withRepeat(
        withTiming(-8, { duration: 700, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      );
    } else if (mood === 'cast') {
      translateY.value = withRepeat(
        withTiming(-4, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      );
    }
  }, [mood]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  const orbGlow = mood === 'cast' || mood === 'super' || mood === 'excited';
  const showSparkles = mood === 'super' || mood === 'excited';
  const showZzz = mood === 'sleep' || mood === 'sad';

  return (
    <Animated.View style={[{ width: size, height: size }, animStyle]}>
      <Svg width={size} height={size} viewBox="0 0 140 140">
        <Defs>
          <LinearGradient id={hatG} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#7E5BD5" />
            <Stop offset="1" stopColor="#5535B5" />
          </LinearGradient>
          <LinearGradient id={capeG} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#6D4AC9" />
            <Stop offset="1" stopColor="#3E2680" />
          </LinearGradient>
          <RadialGradient id={orbG} cx="0.4" cy="0.4" r="0.6">
            <Stop offset="0" stopColor="#FFF6CF" />
            <Stop offset="0.5" stopColor="#E8B53A" />
            <Stop offset="1" stopColor="#9A6E10" />
          </RadialGradient>
        </Defs>

        {/* Staff */}
        <G transform="rotate(-12, 110, 90)">
          <Rect x={108} y={50} width={6} height={80} rx={2} fill="#7A5A2E" />
          <Rect x={107} y={64} width={8} height={3} fill="#5A3F1E" />
          <Rect x={107} y={100} width={8} height={3} fill="#5A3F1E" />
          <Path d="M104 50 q7 -10 14 0" stroke="#7A5A2E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <Circle cx={111} cy={44} r={10} fill={`url(#${orbG})`} />
          <Circle cx={108} cy={41} r={3} fill="#FFF6CF" opacity={0.8} />
          {orbGlow && (
            <G>
              <Circle cx={111} cy={44} r={14} fill="none" stroke="#E8B53A" strokeWidth={1.5} opacity={0.6} />
              <Circle cx={111} cy={44} r={18} fill="none" stroke="#E8B53A" strokeWidth={1} opacity={0.3} />
            </G>
          )}
        </G>

        {/* Cape back */}
        <Path d="M30 90 Q40 78 50 80 L50 130 Q40 132 30 128 Z" fill={`url(#${capeG})`} />
        <Path d="M90 80 Q100 78 110 90 L110 128 Q100 132 90 130 Z" fill={`url(#${capeG})`} />

        {/* Body */}
        <Path d="M44 76 Q50 70 70 70 Q90 70 96 76 L100 124 Q70 132 40 124 Z" fill="#6D4AC9" />
        <Rect x={42} y={100} width={56} height={6} fill="#E8B53A" />
        <Rect x={66} y={98} width={8} height={10} rx={1} fill="#C8951B" />
        <Path d="M70 86 l1.2 3.5 3.5 0.5 -2.6 2.4 0.6 3.6 -2.7 -1.8 -2.7 1.8 0.6 -3.6 -2.6 -2.4 3.5 -0.5 z" fill="#E8B53A" />

        {/* Head */}
        <Ellipse cx={70} cy={62} rx={20} ry={20} fill="#F4D5B5" />
        <Path d="M50 56 Q70 60 90 56 L90 50 Q70 48 50 50 Z" fill="#2A1F3D" opacity={0.12} />

        {/* Eyes */}
        <Eye cx={62} cy={62} mood={mood} />
        <Eye cx={78} cy={62} mood={mood} />
        {/* Cheeks */}
        <Ellipse cx={58} cy={72} rx={3.5} ry={2} fill="#E8A0A0" opacity={0.55} />
        <Ellipse cx={82} cy={72} rx={3.5} ry={2} fill="#E8A0A0" opacity={0.55} />
        <Mouth mood={mood} />

        {/* Hat */}
        <Path d="M40 50 Q45 48 70 48 Q95 48 100 50 L82 14 Q72 8 60 14 Z" fill={`url(#${hatG})`} />
        <Path d="M36 50 Q70 56 104 50 L100 56 Q70 62 40 56 Z" fill="#5535B5" />
        <Path d="M48 44 Q70 48 92 44 L90 50 Q70 54 50 50 Z" fill="#E8B53A" />
        <Path d="M71 12 l1 3 3 0.5 -2.2 2 0.5 3 -2.3 -1.5 -2.3 1.5 0.5 -3 -2.2 -2 3 -0.5 z" fill="#E8B53A" />

        {/* Super sparkles */}
        {showSparkles && (
          <G>
            <Circle cx={22} cy={40} r={2} fill="#E8B53A" />
            <Circle cx={118} cy={60} r={2} fill="#E8B53A" />
            <Circle cx={20} cy={80} r={1.5} fill="#E8B53A" opacity={0.7} />
          </G>
        )}

        {/* Sleep / sad zzz */}
        {showZzz && (
          <G fill="#9085A8">
            <SvgText x={100} y={38} fontSize={13} fontWeight="700">z</SvgText>
            <SvgText x={110} y={28} fontSize={13} fontWeight="700">Z</SvgText>
          </G>
        )}
      </Svg>
    </Animated.View>
  );
}