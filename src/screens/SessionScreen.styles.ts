import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../theme';

export const slot = StyleSheet.create({
  wrap: {
    width: 52, height: 52, borderRadius: 14, borderWidth: 1.5,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: Colors.ink, shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12, shadowRadius: 8, elevation: 3,
  },
  wrapEmpty: { opacity: 0.3 },
  badge: {
    position: 'absolute', top: -6, right: -6,
    minWidth: 20, height: 20, paddingHorizontal: 4,
    borderRadius: 999, backgroundColor: Colors.ink,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: Colors.bgCard,
  },
  badgeText: { fontSize: 11, fontFamily: Fonts.bold, color: Colors.bgCard },
  ring: {
    position: 'absolute',
    top: -4, left: -4, right: -4, bottom: -4,
    borderRadius: 17, borderWidth: 2,
  },
});

export const over = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center', justifyContent: 'center',
    padding: 24, zIndex: 99,
  },
  card: {
    backgroundColor: Colors.bgCard, borderRadius: 20, padding: 24,
    alignItems: 'center', width: '100%', gap: 12,
  },
  emoji: { fontSize: 52 },
  title: { fontSize: 22, fontFamily: Fonts.bold, color: Colors.ink },
  sub: { fontSize: 14, fontFamily: Fonts.regular, color: Colors.textMuted, textAlign: 'center' },
  btnPrimary: {
    width: '100%', backgroundColor: Colors.purple, borderRadius: 14,
    paddingVertical: 14, alignItems: 'center', marginTop: 4,
  },
  btnPrimaryText: { color: Colors.bgCard, fontFamily: Fonts.bold, fontSize: 16 },
  btnGhost: { width: '100%', paddingVertical: 12, alignItems: 'center' },
  btnGhostText: { color: Colors.textFaint, fontFamily: Fonts.regular, fontSize: 14 },
});

export const nl = StyleSheet.create({
  root: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 32, gap: 12,
  },
  emoji: { fontSize: 64 },
  title: { fontSize: 26, fontFamily: Fonts.bold, color: Colors.ink },
  sub: { fontSize: 16, fontFamily: Fonts.regular, color: Colors.textMuted, textAlign: 'center', lineHeight: 26 },
  countdown: { fontSize: 32, fontFamily: Fonts.bold, color: Colors.red },
  hint: { fontSize: 12, fontFamily: Fonts.regular, color: Colors.textDisabled, marginTop: 4 },
  btn: {
    marginTop: 12, backgroundColor: Colors.purple, borderRadius: 14,
    paddingVertical: 14, paddingHorizontal: 32,
  },
  btnText: { color: Colors.bgCard, fontFamily: Fonts.bold, fontSize: 16 },
});

export const hud = StyleSheet.create({
  root: {
    paddingHorizontal: 16, paddingTop: 4, paddingBottom: 8,
    backgroundColor: Colors.bgCard,
    borderBottomWidth: 1, borderBottomColor: Colors.purpleBorder,
    gap: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  exitIcon: { fontSize: 18, color: Colors.textFaint, fontFamily: Fonts.bold },

  progressBg: { flex: 1, height: 12, borderRadius: 999, backgroundColor: Colors.purpleBar, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 999, backgroundColor: Colors.purple },
  count: { fontSize: 12, fontFamily: Fonts.bold, color: Colors.textMuted, minWidth: 32, textAlign: 'right' },

  timerBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8,
    padding: 8, borderRadius: 10, borderWidth: 1.5,
    backgroundColor: Colors.goldBg, borderColor: Colors.gold,
  },
  timerBoxUrgent: { backgroundColor: Colors.redBg, borderColor: Colors.red },
  timerBarBg: { flex: 1, height: 6, borderRadius: 999, backgroundColor: 'rgba(42,31,61,0.1)', overflow: 'hidden' },
  timerBarFill: { height: '100%', borderRadius: 999 },
  timerNum: { fontSize: 11, fontFamily: Fonts.bold, color: Colors.goldBrown, minWidth: 30, textAlign: 'right' },
  timerNumUrgent: { color: Colors.redDark },

  livesBox: {
    padding: 4, backgroundColor: Colors.bgCard, borderRadius: 10,
    borderWidth: 1.5, borderColor: Colors.redBg,
  },
});

export const footer = StyleSheet.create({
  root: { paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 20 },
  feedback: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  iconWrap: { width: 48, height: 48, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  feedbackTitle: { fontSize: 18, fontFamily: Fonts.bold },
  feedbackSub: { fontSize: 13, fontFamily: Fonts.regular, marginTop: 2 },
});

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },

  body: { flex: 1, position: 'relative' },

  // Perks flutuantes centralizados acima do nav
  itemSlots: {
    position: 'absolute',
    bottom: 16,
    left: 0, right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    zIndex: 10,
  },

  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 96,
  },

  runeLabel: {
    fontSize: 11, fontFamily: Fonts.bold, letterSpacing: 1,
    color: Colors.textFaint, textTransform: 'uppercase',
  },
  questionTitle: {
    fontSize: 28, fontFamily: Fonts.bold, color: Colors.ink,
    marginTop: 6, marginBottom: 14,
  },

  mascotRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 14 },
  bubble: {
    flex: 1, marginTop: 14,
    backgroundColor: Colors.bgCard, borderRadius: 14,
    padding: 12, borderWidth: 1, borderColor: Colors.purpleBar,
    shadowColor: Colors.ink, shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
    position: 'relative',
  },
  bubbleTail: {
    position: 'absolute', left: -8, top: 14,
    width: 0, height: 0,
    borderTopWidth: 7, borderBottomWidth: 7, borderRightWidth: 10,
    borderTopColor: 'transparent', borderBottomColor: 'transparent',
    borderRightColor: Colors.bgCard,
  },
  bubbleText: { fontSize: 13, fontFamily: Fonts.regular, color: Colors.bubbleText, lineHeight: 19 },

  // Countdown bar dentro do balão
  feedbackBarBg: {
    height: 4, borderRadius: 999,
    backgroundColor: 'rgba(42,31,61,0.08)',
    overflow: 'hidden', marginTop: 8,
  },
  feedbackBarFill: { height: '100%', borderRadius: 999 },

  // Grid 2×2 para respostas curtas
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  gridItemHalf: {
    width: '50%',
    paddingHorizontal: 5,
    paddingBottom: 10,
  },
  // Grid coluna única para respostas longas
  gridColumn: {
    flexDirection: 'column',
    gap: 10,
  },
  gridItemFull: {},

  fillInContainer: { gap: 10 },
  fillInInput: {
    backgroundColor: Colors.bgCard, borderRadius: 14,
    borderWidth: 1.5, borderColor: Colors.purpleBar,
    paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 20, fontFamily: Fonts.bold, color: Colors.ink,
  },
  fillInBtn: {
    backgroundColor: Colors.purple, borderRadius: 14,
    paddingVertical: 14, alignItems: 'center',
  },
  fillInBtnText: { color: Colors.bgCard, fontFamily: Fonts.bold, fontSize: 16 },

  pauseBanner: {
    position: 'absolute', bottom: 96, left: 16, right: 16,
    backgroundColor: Colors.purpleLight, borderRadius: 8,
    paddingVertical: 6, paddingHorizontal: 12, alignItems: 'center',
    zIndex: 5,
  },
  pauseText: { fontSize: 12, fontFamily: Fonts.bold, color: Colors.purpleMid },
});
