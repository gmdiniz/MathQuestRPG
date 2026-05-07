import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenBackground } from '../components/ScreenBackground';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store';
import {
  AVAILABLE_WORLDS,
  getFlatEpisodes,
  getEpisodeState,
} from '../content';
import type { Journey, Episode } from '../types/content';
import { styles } from './MapScreen.styles';
import { t } from '../locales/pt-BR';

// ─── Helpers ───────────────────────────────────────────────────

function episodeIcon(state: 'done' | 'current' | 'locked', order: number): string {
  if (state === 'locked') return '🔒';
  if (state === 'done') return '✓';
  return order === 1 ? '⚔️' : '📖';
}

// ─── Sub-components ────────────────────────────────────────────

function StarRow({ count }: { count: number }) {
  return (
    <View style={styles.starsRow}>
      {[1, 2, 3].map((i) => (
        <Text key={i} style={i <= count ? styles.starFilled : styles.starEmpty}>★</Text>
      ))}
    </View>
  );
}

function EpisodeNode({
  episode,
  state,
  stars,
  onPress,
}: {
  episode: Episode;
  state: 'done' | 'current' | 'locked';
  stars: number;
  onPress: () => void;
}) {
  const circleStyle = [
    styles.episodeCircle,
    state === 'done' && styles.episodeCircleDone,
    state === 'current' && styles.episodeCircleCurrent,
    state === 'locked' && styles.episodeCircleLocked,
  ];

  const labelStyle = [
    styles.episodeLabel,
    state === 'current' && styles.episodeLabelCurrent,
    state === 'locked' && styles.episodeLabelLocked,
  ];

  return (
    <Pressable
      style={styles.episodeNode}
      onPress={onPress}
      disabled={state === 'locked'}
    >
      <View style={circleStyle}>
        <Text style={styles.episodeIcon}>{episodeIcon(state, episode.order)}</Text>
      </View>
      <StarRow count={stars} />
      <Text style={labelStyle} numberOfLines={2}>
        {episode.episode_name}
      </Text>
    </Pressable>
  );
}

function JourneySection({
  journey,
  completedEpisodes,
  episodeStars,
  flatIds,
  onEpisodePress,
}: {
  journey: Journey;
  completedEpisodes: string[];
  episodeStars: Record<string, number>;
  flatIds: string[];
  onEpisodePress: (episodeId: string) => void;
}) {
  const sorted = journey.episodes.slice().sort((a, b) => a.order - b.order);

  return (
    <View style={styles.journeySection}>
      <View style={styles.journeyHeader}>
        <Text style={styles.journeyNumber}>JORNADA {journey.order}</Text>
        <Text style={styles.journeyName}>{journey.journey_name}</Text>
        <Text style={styles.journeyTheme}>{journey.thematic_unit}</Text>
      </View>
      <View style={styles.episodeRow}>
        {sorted.map((episode) => {
          const state = getEpisodeState(episode.episode_id, completedEpisodes, flatIds);
          const stars = episodeStars[episode.episode_id] ?? 0;
          return (
            <EpisodeNode
              key={episode.episode_id}
              episode={episode}
              state={state}
              stars={stars}
              onPress={() => onEpisodePress(episode.episode_id)}
            />
          );
        })}
      </View>
    </View>
  );
}

// ─── MapScreen ─────────────────────────────────────────────────

export function MapScreen() {
  const navigation = useNavigation<any>();
  const player = useStore((s) => s.player);

  const world = AVAILABLE_WORLDS[0];
  const completedEpisodes = player.completedEpisodes ?? [];
  const episodeStars = player.episodeStars ?? {};
  const flatEpisodes = world ? getFlatEpisodes(world) : [];
  const flatIds = flatEpisodes.map((e) => e.episode_id);
  const completedCount = completedEpisodes.length;
  const totalCount = world?.total_episodes ?? 0;
  const sortedJourneys = world
    ? world.journeys.slice().sort((a, b) => a.order - b.order)
    : [];

  const goToSession = (episodeId: string) =>
    navigation.navigate('Session', { episodeId });

  return (
    <ScreenBackground>
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <ImageBackground
        source={require('../../assets/frame-bronze-sem-lateral.png')}
        style={styles.header}
        resizeMode="stretch"
      >
        <View style={styles.headerText}>
          <Text style={styles.worldLabel}>{t.map.journeyLabel}</Text>
          <Text style={styles.worldName}>{world?.world_name ?? t.map.journeyTitle}</Text>
        </View>
        <ImageBackground
          source={require('../../assets/phase-badge.png')}
          style={styles.progressBadge}
          resizeMode="contain"
        >
          <Text style={styles.progressBadgeText}>
            {completedCount}/{totalCount}
          </Text>
        </ImageBackground>
      </ImageBackground>

      {/* Scrollable map */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Journey sections */}
        {sortedJourneys.map((journey, idx) => (
          <React.Fragment key={journey.journey_id}>
            <JourneySection
              journey={journey}
              completedEpisodes={completedEpisodes}
              episodeStars={episodeStars}
              flatIds={flatIds}
              onEpisodePress={goToSession}
            />
            {idx < sortedJourneys.length - 1 && (
              <View style={styles.sectionDivider} />
            )}
          </React.Fragment>
        ))}

        {/* Locked worlds coming soon */}
        <View style={styles.sectionDivider} />
        <View style={styles.comingSoonSection}>
          <Text style={styles.comingSoonTitle}>{t.map.worldsComingSoon}</Text>
          {[
            { grade: '2º ano', name: 'Reino das Operações', icon: '⚡' },
            { grade: '3º ano', name: 'Mundo das Frações', icon: '🔢' },
            { grade: '4º ano', name: 'Galáxia dos Decimais', icon: '🌌' },
          ].map((w) => (
            <View key={w.name} style={styles.worldLocked}>
              <View style={styles.worldLockedIconBox}>
                <Text style={styles.worldLockedIcon}>{w.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.worldLockedGrade}>{w.grade}</Text>
                <Text style={styles.worldLockedName}>{w.name}</Text>
              </View>
              <View style={styles.worldLockedBadge}>
                <Text style={styles.worldLockedBadgeText}>🔒 Em breve</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
    </ScreenBackground>
  );
}
