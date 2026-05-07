import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useStore } from '../store';
import { LIFE_RESTORE_MS } from '../game';
import { ITEMS, ITEM_SLOTS, ItemId } from '../game/items';
import { AVAILABLE_WORLDS, getCurrentEpisode } from '../content';
import { strip, ws, gr, inv, sl, styles } from './HomeScreen.styles';
import { t } from '../locales/pt-BR';
import { ScreenBackground } from '../components/ScreenBackground';

// ─── StatStrip ────────────────────────────────────────────────
function StatStrip() {
  const player = useStore((s) => s.player);
  return (
    <ImageBackground
      source={require('../../assets/frame-bronze-sem-lateral.png')}
      style={strip.row}
      resizeMode="stretch"
    >
      <View style={strip.item}>
        <Text style={strip.flameIcon}>🔥</Text>
        <Text style={[strip.value, { color: '#FF8A80' }]}>{player.dailyStreak}</Text>
      </View>
      <View style={strip.item}>
        <Text style={strip.gemIcon}>💎</Text>
        <Text style={[strip.value, { color: '#FFD54F' }]}>{player.gems}</Text>
      </View>
      <View style={[strip.item, { marginLeft: 'auto' }]}>
        <Text style={{ fontSize: 16 }}>❤️</Text>
        <Text style={strip.value}>
          {player.lives}
          <Text style={{ color: 'rgba(255,255,255,0.5)' }}>/{3}</Text>
        </Text>
      </View>
    </ImageBackground>
  );
}


// ─── WeekStrip ─────────────────────────────────────────────────
// Exibe Seg–Dom fixo; activity[6] = hoje, activity[6 - n] = n dias atrás
function WeekStrip({ activity }: { activity: boolean[] }) {
  const raw = new Date().getDay();
  const todayDow = raw === 0 ? 6 : raw - 1; // Mon=0 … Sun=6

  return (
    <View style={ws.row}>
      {[0, 1, 2, 3, 4, 5, 6].map((d) => {
        const daysAgo = todayDow - d;
        const isFuture = daysAgo < 0;
        const isDone = !isFuture && (activity[6 - daysAgo] ?? false);
        const isToday = d === todayDow;
        return (
          <View key={d} style={[ws.col, isFuture && { opacity: 0.35 }]}>
            <Text style={[ws.label, isToday && ws.labelToday]}>{t.weekDays[d]}</Text>
            <View style={[ws.circle, isDone && ws.circleDone, isToday && !isDone && ws.circleToday]}>
              {isDone && <Text style={{ fontSize: 16 }}>🔥</Text>}
              {!isDone && isToday && <Text style={{ fontSize: 14 }}>🔥</Text>}
            </View>
          </View>
        );
      })}
    </View>
  );
}


// ─── GoalRow ───────────────────────────────────────────────────
function GoalRow({
  icon, tint, tintBg, title, value, max, unit,
}: {
  icon: string; tint: string; tintBg: string;
  title: string; value: number; max: number; unit?: string;
}) {
  const pct = Math.min(1, value / max) * 100;
  return (
    <View style={gr.card}>
      <View style={[gr.iconBox, { backgroundColor: tintBg }]}>
        <Text style={{ fontSize: 20 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={gr.title}>{title}</Text>
        <View style={gr.barRow}>
          <View style={gr.barBg}>
            <View style={[gr.barFill, { width: `${pct}%` as any, backgroundColor: tint }]} />
          </View>
          <Text style={gr.barLabel}>
            {value}/{max}{unit ? ` ${unit}` : ''}
          </Text>
        </View>
      </View>
    </View>
  );
}


// ─── InvSlot ───────────────────────────────────────────────────
function InvSlot({ icon, tint, tintBg, count }: {
  icon: string; tint: string; tintBg: string; count: number;
}) {
  return (
    <View style={[inv.slot, { backgroundColor: tintBg, borderColor: tint }]}>
      <Text style={{ fontSize: 24 }}>{icon}</Text>
      <View style={inv.badge}>
        <Text style={inv.badgeText}>{count}</Text>
      </View>
    </View>
  );
}


// ─── SectionLabel ──────────────────────────────────────────────
function SectionLabel({ children, action }: { children: string; action?: string }) {
  return (
    <View style={sl.row}>
      <Text style={sl.label}>{children}</Text>
      {action && <Text style={sl.action}>{action}</Text>}
    </View>
  );
}


// ─── Mission display config ────────────────────────────────────
const MISSION_DISPLAY: Record<string, { icon: string; tint: string; tintBg: string; unit?: string }> = {
  xp_30:      { icon: '✨', tint: '#C8951B', tintBg: '#FBF1D5', unit: 'XP' },
  xp_50:      { icon: '✨', tint: '#C8951B', tintBg: '#FBF1D5', unit: 'XP' },
  xp_100:     { icon: '✨', tint: '#C8951B', tintBg: '#FBF1D5', unit: 'XP' },
  sessions_2: { icon: '✅', tint: '#2EAB7C', tintBg: '#D9F2E5' },
  sessions_3: { icon: '✅', tint: '#2EAB7C', tintBg: '#D9F2E5' },
  correct_10: { icon: '⭐', tint: '#6D4AC9', tintBg: '#EFE9FA' },
  correct_20: { icon: '⭐', tint: '#6D4AC9', tintBg: '#EFE9FA' },
  perfect_1:  { icon: '👑', tint: '#C8951B', tintBg: '#FBF1D5' },
  streak_3:   { icon: '🔥', tint: '#C64545', tintBg: '#F8E0E0' },
  streak_5:   { icon: '🔥', tint: '#C64545', tintBg: '#F8E0E0' },
};

// ─── HomeScreen ────────────────────────────────────────────────
export function HomeScreen() {
  const navigation = useNavigation<any>();
  const player = useStore((s) => s.player);
  const checkLivesRestoration = useStore((s) => s.checkLivesRestoration);

  // Restore lives whenever this screen comes into focus
  useFocusEffect(
    React.useCallback(() => { checkLivesRestoration(); }, [checkLivesRestoration])
  );

  const world = AVAILABLE_WORLDS[0];
  const completedEpisodes = player.completedEpisodes ?? [];
  const currentEpisode = world ? getCurrentEpisode(world, completedEpisodes) : undefined;
  const currentJourney = world?.journeys.find((j) =>
    j.episodes.some((e) => e.episode_id === currentEpisode?.episode_id)
  );
  const completedCount = completedEpisodes.length;
  const totalEpisodes = world?.total_episodes ?? 1;
  const progressPct = (completedCount / totalEpisodes) * 100;

  // Minutes until next life restores
  const minsToNextLife = player.lives < 3 && player.livesLastLostAt > 0
    ? Math.ceil(
        (LIFE_RESTORE_MS - (Date.now() - player.livesLastLostAt) % LIFE_RESTORE_MS) / 60_000
      )
    : null;

  return (
    <ScreenBackground>
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatStrip />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greetingPad}>
          <Text style={styles.greeting}>{t.home.greeting(player.name)}</Text>
          <Text style={styles.greetingSub}>
            {player.gender === 'maga' ? t.home.subtitleMaga : t.home.subtitleMago}
          </Text>
        </View>

        {/* Sequência Arcana hero card */}
        <View style={styles.padH}>
          <LinearGradient
            colors={['#2A1F3D', '#5535B5']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            <Text style={styles.heroBadge}>{t.home.streakBadge}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
              <Text style={styles.heroNum}>{player.dailyStreak}</Text>
              <Text style={styles.heroNumLabel}>{t.common.days}</Text>
            </View>
            <Text style={styles.heroSub}>{t.home.streakHint}</Text>
            <View style={{ marginTop: 16 }}>
              <WeekStrip activity={player.weekActivity} />
            </View>
          </LinearGradient>
        </View>

        {/* Continue lesson */}
        <SectionLabel>{t.home.sectionLesson}</SectionLabel>
        <View style={styles.padH}>
          <Pressable
            style={({ pressed }) => [
              styles.lessonCard,
              player.lives === 0 && styles.lessonCardBlocked,
              pressed && player.lives > 0 && { opacity: 0.88 },
            ]}
            onPress={() =>
              player.lives > 0 && navigation.navigate('Session', { episodeId: currentEpisode?.episode_id })
            }
            disabled={player.lives === 0 || !currentEpisode}
          >
            <View style={styles.lessonIconBox}>
              <Text style={{ fontSize: 28 }}>📖</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.lessonChapter}>
                {t.home.episodeLabel(currentJourney?.journey_name ?? '')}
              </Text>
              <Text style={styles.lessonTitle} numberOfLines={2}>
                {currentEpisode?.episode_name ?? 'Mundo concluído!'}
              </Text>
              <View style={styles.lessonBarBg}>
                <View style={[styles.lessonBarFill, { width: `${progressPct}%` as any }]} />
              </View>
            </View>
            {player.lives === 0 ? (
              <View style={styles.restoreBox}>
                <Text style={styles.restoreIcon}>⏳</Text>
                <Text style={styles.restoreLabel}>
                  {minsToNextLife != null ? t.home.livesRestoreMin(minsToNextLife) : '--'}
                </Text>
              </View>
            ) : (
              <View style={styles.playBtn}>
                <Text style={{ color: '#fff', fontSize: 18 }}>▶</Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* Daily missions */}
        <SectionLabel action={t.home.missionsAction}>{t.home.sectionMissions}</SectionLabel>
        <View style={[styles.padH, { gap: 10 }]}>
          {player.missions.length > 0 ? (
            player.missions.map((mission) => {
              const d = MISSION_DISPLAY[mission.id] ?? { icon: '🎯', tint: '#6D4AC9', tintBg: '#EFE9FA' };
              return (
                <GoalRow
                  key={mission.id}
                  icon={d.icon}
                  tint={d.tint}
                  tintBg={d.tintBg}
                  title={mission.label}
                  value={mission.current}
                  max={mission.target}
                  unit={d.unit}
                />
              );
            })
          ) : (
            <Text style={styles.missionsEmpty}>{t.home.missionsEmpty}</Text>
          )}
        </View>

        {/* Quick inventory */}
        <SectionLabel>{t.home.sectionInventory}</SectionLabel>
        <View style={[styles.padH, styles.invRow]}>
          {ITEM_SLOTS.filter((id) => (player.inventory[id] ?? 0) > 0).map((id) => {
            const item = ITEMS[id as ItemId];
            return (
              <InvSlot
                key={id}
                icon={item.icon}
                tint={item.tint}
                tintBg={item.bg}
                count={player.inventory[id] ?? 0}
              />
            );
          })}
          {ITEM_SLOTS.every((id) => (player.inventory[id] ?? 0) === 0) && (
            <Text style={styles.invEmpty}>{t.home.inventoryEmpty}</Text>
          )}
        </View>

        {/* Arena */}
        <SectionLabel>{t.home.sectionArena}</SectionLabel>
        <View style={[styles.padH, { marginBottom: 24 }]}>
          <View style={styles.arenaCard}>
            <View style={styles.arenaIconBox}>
              <Text style={{ fontSize: 20 }}>👑</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.arenaTitle}>{t.home.arenaTitle}</Text>
              <Text style={styles.arenaSub}>{t.home.arenaSub}</Text>
            </View>
            <Text style={{ color: '#9085A8', fontSize: 20 }}>›</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
    </ScreenBackground>
  );
}
