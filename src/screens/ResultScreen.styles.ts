import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../theme';

export const sc = StyleSheet.create({
  card: { flex: 1, borderRadius: 12, padding: 14, alignItems: 'center', gap: 4 },
  value: { fontSize: 18, fontFamily: Fonts.bold },
  label: { fontSize: 11, fontFamily: Fonts.regular, color: 'rgba(255,255,255,0.7)' },
});

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },

  body: {
    flex: 1, alignItems: 'center',
    paddingHorizontal: 24,
    position: 'relative', overflow: 'hidden',
  },

  title: { fontSize: 28, fontFamily: Fonts.display, color: Colors.gold, marginTop: 16, textAlign: 'center' },
  sub:   { fontSize: 14, fontFamily: Fonts.regular, color: 'rgba(255,255,255,0.85)', marginTop: 6, textAlign: 'center' },

  starsRow: { flexDirection: 'row', gap: 8, marginTop: 16 },
  starIcon: { fontSize: 40 },

  statsRow: { flexDirection: 'row', gap: 10, marginTop: 20, width: '100%' },

  streakCard: {
    marginTop: 14, width: '100%',
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1, borderColor: 'rgba(232,181,58,0.3)',
    flexDirection: 'row', alignItems: 'center',
    gap: 12, padding: 14,
  },
  streakTitle: { fontSize: 14, fontFamily: Fonts.bold, color: Colors.bgCard },
  streakSub:   { fontSize: 12, fontFamily: Fonts.regular, color: 'rgba(255,255,255,0.7)', marginTop: 2 },

  unlockCard: {
    marginTop: 10, width: '100%',
    borderRadius: 14,
    backgroundColor: 'rgba(232,181,58,0.12)',
    borderWidth: 1.5, borderColor: Colors.gold,
    flexDirection: 'row', alignItems: 'center',
    gap: 12, padding: 14,
  },
  unlockIconBox: {
    width: 48, height: 48, borderRadius: 12,
    backgroundColor: Colors.gold,
    alignItems: 'center', justifyContent: 'center',
  },
  unlockBadge: { fontSize: 10, fontFamily: Fonts.bold, color: Colors.gold, letterSpacing: 1 },
  unlockName:  { fontSize: 15, fontFamily: Fonts.bold, color: Colors.bgCard, marginTop: 2 },
  unlockChevron: { fontSize: 22, color: Colors.gold },

  footer: { paddingHorizontal: 24, paddingBottom: 32, gap: 10 },
  btnPrimary: {
    backgroundColor: Colors.gold, borderRadius: 14,
    paddingVertical: 16, alignItems: 'center',
    shadowColor: Colors.goldDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1, shadowRadius: 0, elevation: 4,
  },
  btnPrimaryText: { color: Colors.ink, fontFamily: Fonts.bold, fontSize: 16 },
  btnGhost:     { paddingVertical: 14, alignItems: 'center' },
  btnGhostText: { color: 'rgba(255,255,255,0.85)', fontFamily: Fonts.regular, fontSize: 14 },
});
