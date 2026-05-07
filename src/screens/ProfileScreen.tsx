import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { XPBar } from '../components/XPBar';
import { ScreenBackground } from '../components/ScreenBackground';
import { useStore } from '../store';
import { getXPProgressInLevel, xpRequiredForLevel, getTitleForLevel } from '../game';
import { BADGES } from '../game/achievements';
import { ps, bc, hr, styles } from './ProfileScreen.styles';
import { t } from '../locales/pt-BR';

// ─── ProfileStat ───────────────────────────────────────────────
function ProfileStat({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <ImageBackground
      source={require('../../assets/stone-frame.png')}
      style={ps.box}
      imageStyle={ps.boxImg}
      resizeMode="stretch"
    >
      <Text style={{ fontSize: 16 }}>{icon}</Text>
      <Text style={ps.value}>{value}</Text>
      <Text style={ps.label}>{label}</Text>
    </ImageBackground>
  );
}


// ─── BadgeCard ─────────────────────────────────────────────────
function BadgeCard({ icon, bg, name, sub, locked = false }: {
  icon: string; bg: string; name: string; sub: string; locked?: boolean;
}) {
  return (
    <ImageBackground
      source={require('../../assets/scroll-slot.png')}
      style={[bc.card, { opacity: locked ? 0.5 : 1 }]}
      imageStyle={bc.cardImg}
      resizeMode="stretch"
    >
      <View style={[bc.iconBox, { backgroundColor: bg }]}>
        <Text style={{ fontSize: 24 }}>{icon}</Text>
      </View>
      <Text style={bc.name}>{name}</Text>
      <Text style={bc.sub}>{sub}</Text>
    </ImageBackground>
  );
}


// ─── HistoryRow ────────────────────────────────────────────────
function HistoryRow({ icon, title, sub }: { icon: string; title: string; sub: string }) {
  return (
    <View style={hr.card}>
      <View style={hr.iconBox}>
        <Text style={{ fontSize: 18 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={hr.title}>{title}</Text>
        <Text style={hr.sub}>{sub}</Text>
      </View>
    </View>
  );
}


function relativeDate(dateStr: string): string {
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().split('T')[0];
  if (dateStr === today) return t.profile.dateToday;
  if (dateStr === yesterday) return t.profile.dateYesterday;
  const diff = Math.round(
    (new Date(today).getTime() - new Date(dateStr).getTime()) / 86_400_000
  );
  return t.profile.dateAgo(diff);
}

// ─── ProfileScreen ─────────────────────────────────────────────
export function ProfileScreen() {
  const navigation = useNavigation<any>();
  const player = useStore((s) => s.player);
  const xpInLevel = getXPProgressInLevel(player.xp);
  const xpMax = xpRequiredForLevel(player.level);
  const xpPct = (xpInLevel / xpMax) * 100;
  const title = getTitleForLevel(player.level, player.gender);

  return (
    <ScreenBackground>
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Purple leather header */}
      <ImageBackground
        source={require('../../assets/purple-leather-background.png')}
        style={styles.header}
        resizeMode="cover"
      >
        {/* Vignette */}
        <LinearGradient colors={['rgba(0,0,0,0.55)', 'transparent']} style={styles.vigTop} />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.55)']} style={styles.vigBottom} />
        <LinearGradient colors={['rgba(0,0,0,0.4)', 'transparent']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.vigLeft} />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.4)']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.vigRight} />
        {/* Metallic borders */}
        <LinearGradient colors={['#5A3E10', '#C8951B', '#F0C040', '#C8951B', '#5A3E10']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.metalBorderTop} />
        <LinearGradient colors={['#5A3E10', '#C8951B', '#F0C040', '#C8951B', '#5A3E10']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.metalBorderBottom} />

        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>{t.profile.headerTitle}</Text>
          <Pressable hitSlop={12} onPress={() => navigation.navigate('Settings')}>
            <Text style={{ fontSize: 20, opacity: 0.8 }}>⚙️</Text>
          </Pressable>
        </View>

        <View style={styles.avatarRow}>
          <View style={styles.avatarWrap}>
            <Image
              source={require('../../assets/mage-profile.png')}
              style={styles.avatarImg}
              resizeMode="cover"
            />
            <ImageBackground
              source={require('../../assets/round-golden-badge.png')}
              style={styles.levelBadge}
              imageStyle={styles.levelBadgeImg}
              resizeMode="cover"
            >
              <Text style={styles.levelBadgeText}>{player.level}</Text>
            </ImageBackground>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.playerName}>{player.name}</Text>
            <Text style={styles.playerSub}>{title} · {t.common.level} {player.level}</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <ProfileStat icon="🔥" value={String(player.dailyStreak)} label={t.common.days} />
          <ProfileStat icon="✨" value={player.xp >= 1000 ? `${(player.xp / 1000).toFixed(1)}k` : String(player.xp)} label={t.common.xpUnit} />
          <ProfileStat icon="💎" value={String(player.gems)} label={t.common.gems} />
          <ProfileStat icon="⭐" value={String(player.level)} label={t.common.level} />
        </View>
      </ImageBackground>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* XP progress */}
        <View style={[styles.padH, styles.xpCard]}>
          <XPBar progress={xpPct / 100} xp={xpInLevel} xpMax={xpMax} level={player.level} />
        </View>

        {/* Achievements */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionLabel}>{t.profile.sectionAchievements}</Text>
          <Text style={styles.sectionAction}>{t.profile.achievementsAction}</Text>
        </View>
        <View style={styles.padH}>
          {[0, 1].map((row) => (
            <View key={row} style={styles.badgeRow}>
              {BADGES.slice(row * 3, row * 3 + 3).map((b) => (
                <BadgeCard
                  key={b.id}
                  icon={b.icon}
                  bg={b.bg}
                  name={b.name}
                  sub={b.sub}
                  locked={!(player.badges[b.id] ?? false)}
                />
              ))}
            </View>
          ))}
        </View>

        {/* History */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionLabel}>{t.profile.sectionHistory}</Text>
        </View>
        <View style={[styles.padH, { gap: 8, marginBottom: 24 }]}>
          {player.history.length > 0 ? (
            player.history.slice(0, 10).map((entry, i) => {
              const starsStr = entry.stars != null
                ? ' · ' + '★'.repeat(entry.stars) + '☆'.repeat(3 - entry.stars)
                : '';
              const totalStr = entry.total != null ? `/${entry.total}` : '/10';
              return (
              <HistoryRow
                key={i}
                icon={entry.perfect ? '⭐' : entry.correct >= 7 ? '✅' : '⚔️'}
                title={(entry.episodeName ?? (entry as any).eloName ?? '—') + starsStr}
                sub={`${relativeDate(entry.date)} · ${entry.xp} XP · ${entry.correct}${totalStr}`}
              />
            );
            })
          ) : (
            <View style={styles.historyEmpty}>
              <Text style={styles.historyEmptyText}>{t.profile.historyEmpty}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
    </ScreenBackground>
  );
}
