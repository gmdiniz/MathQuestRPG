import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { styles } from './MapNode.styles';

export type MapNodeType = 'star' | 'crown' | 'chest' | 'boss';
export type MapNodeState = 'done' | 'current' | 'locked';

interface MapNodeProps {
  type?: MapNodeType;
  label: string;
  state?: MapNodeState;
  progress?: number;
  icon?: string;
}

const STATE_COLORS: Record<MapNodeState, { bg: string; shadow: string }> = {
  done:    { bg: '#E8B53A', shadow: '#C8951B' },
  current: { bg: '#6D4AC9', shadow: '#5535B5' },
  locked:  { bg: '#D4CCE0', shadow: '#B5ACC4' },
};

const BOSS_LOCKED = { bg: '#3D2E5C', shadow: '#2A1F3D' };

const NODE_SIZES: Record<MapNodeType, number> = {
  star: 76, crown: 84, chest: 80, boss: 96,
};

const NODE_ICONS: Record<MapNodeType, string> = {
  star: '⭐', crown: '👑', chest: '💎', boss: '⚔️',
};

export function MapNode({ type = 'star', label, state = 'locked', progress, icon }: MapNodeProps) {
  const isBoss = type === 'boss';
  const colors = isBoss && state === 'locked' ? BOSS_LOCKED : STATE_COLORS[state];
  const size = NODE_SIZES[type];
  const displayIcon = state === 'locked' ? '🔒' : (icon ?? NODE_ICONS[type]);
  const iconFontSize = isBoss ? 38 : 28;
  const borderRadius = isBoss ? 20 : size / 2;

  const ringRadius = size / 2 + 3;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringCenter = (size + 12) / 2;

  return (
    <View style={styles.container}>
      {state === 'current' && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>INICIE</Text>
        </View>
      )}

      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius,
            backgroundColor: colors.bg,
            shadowColor: colors.shadow,
            borderWidth: isBoss ? 2 : 0,
            borderColor: isBoss ? '#E8B53A' : 'transparent',
          },
        ]}
      >
        {/* Progress ring for active node */}
        {state === 'current' && progress != null && (
          <Svg
            width={size + 12}
            height={size + 12}
            style={styles.progressRing}
          >
            <Circle
              cx={ringCenter} cy={ringCenter} r={ringRadius}
              stroke="rgba(122,90,46,0.2)" strokeWidth="4" fill="none"
            />
            <Circle
              cx={ringCenter} cy={ringCenter} r={ringRadius}
              stroke="#E8B53A" strokeWidth="4" fill="none"
              strokeDasharray={`${(progress / 100) * ringCircumference} 9999`}
              strokeLinecap="round"
              rotation="-90"
              origin={`${ringCenter}, ${ringCenter}`}
            />
          </Svg>
        )}
        <Text style={{ fontSize: iconFontSize }}>{displayIcon}</Text>
      </View>

      <Text style={[styles.label, state === 'locked' && styles.labelLocked]}>
        {label}
      </Text>
    </View>
  );
}

