import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../theme';

export const strip = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  flameIcon: { fontSize: 20 },
  gemIcon: { fontSize: 18 },
  value: { fontSize: 16, fontFamily: Fonts.bold, color: '#F5ECD0' },
});

export const ws = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  col: { flex: 1, alignItems: 'center', gap: 8 },
  label: { fontSize: 11, fontFamily: Fonts.bold, color: 'rgba(255,255,255,0.5)' },
  labelToday: { color: Colors.bgCard },
  circle: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center', justifyContent: 'center',
  },
  circleDone: { backgroundColor: Colors.gold },
  circleToday: {
    backgroundColor: 'rgba(232,181,58,0.2)',
    borderWidth: 2,
    borderColor: Colors.gold,
    borderStyle: 'dashed',
  },
});

export const gr = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  iconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 14, fontFamily: Fonts.bold, color: Colors.ink },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  barBg: { flex: 1, height: 6, borderRadius: 999, backgroundColor: Colors.purpleBar, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 999 },
  barLabel: { fontSize: 12, fontFamily: Fonts.bold, color: Colors.textMuted, minWidth: 40, textAlign: 'right' },
});

export const inv = StyleSheet.create({
  slot: {
    flex: 1, aspectRatio: 1, borderRadius: 14, borderWidth: 1.5,
    alignItems: 'center', justifyContent: 'center',
  },
  badge: {
    position: 'absolute', top: -6, right: -6,
    minWidth: 20, height: 20, paddingHorizontal: 5,
    borderRadius: 999, backgroundColor: Colors.ink,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: Colors.bgCard,
  },
  badgeText: { fontSize: 11, fontFamily: Fonts.bold, color: Colors.bgCard },
});

export const sl = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between',
    paddingHorizontal: 20, marginBottom: 12,
  },
  label: { fontSize: 12, fontFamily: Fonts.bold, letterSpacing: 1, color: Colors.textMuted, textTransform: 'uppercase' },
  action: { fontSize: 13, fontFamily: Fonts.bold, color: Colors.purple },
});

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 16 },

  greetingPad: { padding: 20, paddingBottom: 16 },
  greeting: { fontSize: 22, fontFamily: Fonts.bold, color: Colors.ink },
  greetingSub: { fontSize: 14, fontFamily: Fonts.regular, color: Colors.textMuted, marginTop: 4 },

  padH: { paddingHorizontal: 20, marginBottom: 16 },

  heroCard: {
    borderRadius: 18, padding: 20,
    borderWidth: 1, borderColor: Colors.purple,
    overflow: 'hidden',
  },
  heroBadge: { fontSize: 11, fontFamily: Fonts.bold, color: Colors.gold, letterSpacing: 1 },
  heroNum: { fontSize: 56, fontFamily: Fonts.bold, color: Colors.gold, lineHeight: 60 },
  heroNumLabel: { fontSize: 18, fontFamily: Fonts.regular, color: Colors.bgCard, opacity: 0.9 },
  heroSub: { fontSize: 13, fontFamily: Fonts.regular, color: 'rgba(255,255,255,0.85)', marginTop: 4 },

  lessonCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1.5,
    borderColor: Colors.purpleBar,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  lessonIconBox: {
    width: 56, height: 56, borderRadius: 14,
    backgroundColor: Colors.purpleLight,
    alignItems: 'center', justifyContent: 'center',
  },
  lessonIconText: { fontSize: 22, fontFamily: Fonts.bold, color: Colors.purpleMid },
  lessonChapter: { fontSize: 11, fontFamily: Fonts.bold, color: Colors.textFaint, letterSpacing: 1 },
  lessonTitle: { fontSize: 16, fontFamily: Fonts.bold, color: Colors.ink, marginTop: 2 },
  lessonBarBg: { marginTop: 8, height: 8, borderRadius: 999, backgroundColor: Colors.purpleBar, overflow: 'hidden' },
  lessonBarFill: { height: '100%', borderRadius: 999, backgroundColor: Colors.purple },
  playBtn: {
    width: 44, height: 44, borderRadius: 999,
    backgroundColor: Colors.purple,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: Colors.purpleMid,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  lessonCardBlocked: { opacity: 0.6 },
  restoreBox: { alignItems: 'center', gap: 2 },
  restoreIcon: { fontSize: 22 },
  restoreLabel: { fontSize: 11, fontFamily: Fonts.regular, color: Colors.textFaint },
  missionsEmpty: { fontSize: 13, fontFamily: Fonts.regular, color: Colors.textFaint, textAlign: 'center', paddingVertical: 12 },

  invRow: { flexDirection: 'row', gap: 10 },
  invEmpty: { fontSize: 13, fontFamily: Fonts.regular, color: Colors.textFaint, textAlign: 'center', paddingVertical: 12, flex: 1 },

  arenaCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1.5,
    borderColor: Colors.goldBg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  arenaIconBox: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: Colors.goldBg,
    alignItems: 'center', justifyContent: 'center',
  },
  arenaTitle: { fontSize: 14, fontFamily: Fonts.bold, color: Colors.ink },
  arenaSub: { fontSize: 12, fontFamily: Fonts.regular, color: Colors.textMuted, marginTop: 2 },
});
