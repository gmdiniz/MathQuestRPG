import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Mascot } from '../components/Mascot';
import { useStore } from '../store';
import { getEpisodeById, getFlatEpisodes, AVAILABLE_WORLDS } from '../content';
import { sc, styles } from './ResultScreen.styles';
import { t } from '../locales/pt-BR';
import { ScreenBackground } from '../components/ScreenBackground';

interface ResultParams {
  sessionXP: number;
  correctCount: number;
  total: number;
  episodeId: string;
  stars: number;
  streakMax: number;
}

function StatCard({ icon, tint, bg, value, label }: {
  icon: string; tint: string; bg: string; value: string; label: string;
}) {
  return (
    <View style={[sc.card, { backgroundColor: bg }]}>
      <Text style={{ fontSize: 20 }}>{icon}</Text>
      <Text style={[sc.value, { color: tint }]}>{value}</Text>
      <Text style={sc.label}>{label}</Text>
    </View>
  );
}

const DECOR_STARS = [
  { x: 20,  y: 65,  s: 14, c: '#E8B53A' },
  { x: 300, y: 85,  s: 10, c: '#fff' },
  { x: 52,  y: 185, s: 18, c: '#E8B53A' },
  { x: 282, y: 215, s: 12, c: '#fff' },
  { x: 28,  y: 300, s:  9, c: '#E8B53A' },
  { x: 295, y: 320, s: 14, c: '#fff' },
];

export function ResultScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const player = useStore((s) => s.player);

  const {
    sessionXP,
    correctCount,
    total,
    episodeId,
    stars,
    streakMax,
  }: ResultParams = route.params ?? {
    sessionXP: 0,
    correctCount: 0,
    total: 15,
    episodeId: '1.1.1',
    stars: 1,
    streakMax: 0,
  };

  const episode = getEpisodeById(episodeId);
  const world = AVAILABLE_WORLDS[0];
  const flatEpisodes = world ? getFlatEpisodes(world) : [];
  const currentIdx = flatEpisodes.findIndex((e) => e.episode_id === episodeId);
  const nextEpisode = currentIdx >= 0 ? flatEpisodes[currentIdx + 1] : undefined;

  const goToMap = () =>
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainApp', state: { routes: [{ name: 'Map' }] } }],
    });

  const goToSession = () =>
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainApp', state: { routes: [{ name: 'Session', params: { episodeId } }] } }],
    });

  return (
    <ScreenBackground>
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.body}>
        {DECOR_STARS.map((d, i) => (
          <Text key={i} style={{ position: 'absolute', top: d.y, left: d.x, fontSize: d.s, color: d.c, opacity: 0.7 }}>
            ★
          </Text>
        ))}

        <View style={{ marginTop: 20 }}>
          <Mascot mood="super" size={160} />
        </View>

        <Text style={styles.title}>{t.result.title}</Text>
        <Text style={styles.sub}>{episode?.episode_name ?? episodeId}</Text>

        <View style={styles.starsRow}>
          {[1, 2, 3].map((i) => (
            <Text key={i} style={[styles.starIcon, { color: i <= stars ? '#E8B53A' : 'rgba(255,255,255,0.2)' }]}>
              ★
            </Text>
          ))}
        </View>

        <View style={styles.statsRow}>
          <StatCard icon="✨" tint="#E8B53A" bg="rgba(232,181,58,0.15)"  value={`${sessionXP}`}              label={t.result.statXP} />
          <StatCard icon="✅" tint="#2EAB7C" bg="rgba(46,171,124,0.15)"  value={`${correctCount}/${total}`}  label={t.result.statAccuracy} />
          <StatCard icon="🔥" tint="#fff"    bg="rgba(255,255,255,0.1)"  value={`×${streakMax}`}             label={t.result.statCombo} />
        </View>

        <View style={styles.streakCard}>
          <Text style={{ fontSize: 24 }}>🔥</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.streakTitle}>{t.result.streakLabel(player.dailyStreak)}</Text>
            <Text style={styles.streakSub}>{t.result.streakSub}</Text>
          </View>
        </View>

        {nextEpisode && (
          <View style={styles.unlockCard}>
            <View style={styles.unlockIconBox}>
              <Text style={{ fontSize: 26 }}>📖</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.unlockBadge}>{t.result.unlockBadge}</Text>
              <Text style={styles.unlockName}>{nextEpisode.episode_name}</Text>
            </View>
            <Text style={styles.unlockChevron}>›</Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.btnPrimary, pressed && { opacity: 0.88 }]}
          onPress={goToMap}
        >
          <Text style={styles.btnPrimaryText}>{t.result.btnPrimary}</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.btnGhost, pressed && { opacity: 0.7 }]}
          onPress={goToSession}
        >
          <Text style={styles.btnGhostText}>{t.result.btnPractice}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
    </ScreenBackground>
  );
}
