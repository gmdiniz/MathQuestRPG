import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../theme';

export const ps = StyleSheet.create({
  box: {
    flex: 1,
    padding: 8,
    paddingTop: 18,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,
  },
  boxImg: {
    borderRadius: 4,
  },
  value: { fontSize: 18, fontFamily: Fonts.bold, color: Colors.bgCard, marginTop: 4, lineHeight: 20 },
  label: { fontSize: 10, fontFamily: Fonts.regular, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
});

export const bc = StyleSheet.create({
  card: {
    flex: 1, borderRadius: 14, padding: 12,
    alignItems: 'center',
    shadowColor: '#7A5A2E', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  cardImg: { borderRadius: 14 },
  iconBox: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 12, fontFamily: Fonts.bold, color: Colors.ink, textAlign: 'center' },
  sub: { fontSize: 10, fontFamily: Fonts.bold, color: Colors.textMuted, textAlign: 'center', marginBottom: 8 },
});

export const hr = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard, borderRadius: 14, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  iconBox: { width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.bgMain, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 14, fontFamily: Fonts.bold, color: Colors.ink },
  sub: { fontSize: 12, fontFamily: Fonts.regular, color: Colors.textMuted, marginTop: 2 },
});

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },

  header: { paddingBottom: 24, overflow: 'hidden' },

  vigTop: { position: 'absolute', top: 0, left: 0, right: 0, height: 60 },
  vigBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 60 },
  vigLeft: { position: 'absolute', top: 0, left: 0, bottom: 0, width: 40 },
  vigRight: { position: 'absolute', top: 0, right: 0, bottom: 0, width: 40 },

  metalBorderTop: { position: 'absolute', top: 0, left: 0, right: 0, height: 3 },
  metalBorderBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 3 },

  headerTop: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 12,
  },
  headerTitle: { fontSize: 14, fontFamily: Fonts.bold, color: 'rgba(255,255,255,0.6)', letterSpacing: 1 },

  avatarRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12, paddingHorizontal: 20 },
  avatarWrap: {
    width: 84, height: 84,
  },
  avatarImg: { width: 84, height: 84, borderRadius: 999 },
  levelBadge: {
    position: 'absolute', bottom: -4, right: -4,
    width: 34, height: 34,
    alignItems: 'center', justifyContent: 'center',
  },
  levelBadgeImg: { borderRadius: 999 },
  levelBadgeText: { fontSize: 12, fontFamily: Fonts.bold, color: '#F0E0A0' },
  playerName: { fontSize: 20, fontFamily: Fonts.bold, color: Colors.bgCard },
  playerSub: { fontSize: 13, fontFamily: Fonts.regular, color: 'rgba(255,255,255,0.7)', marginTop: 2 },

  statsGrid: { flexDirection: 'row', gap: 8, paddingHorizontal: 20, paddingTop: 4 },

  scroll: { flex: 1 },
  scrollContent: { paddingTop: 16 },

  padH: { paddingHorizontal: 20, marginBottom: 16 },

  xpCard: {
    backgroundColor: Colors.bgCard, borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },

  sectionRow: {
    flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 12, marginBottom: 12,
  },
  sectionLabel: { fontSize: 12, fontFamily: Fonts.bold, letterSpacing: 1, color: Colors.textMuted, textTransform: 'uppercase' },
  sectionAction: { fontSize: 13, fontFamily: Fonts.bold, color: Colors.purple },

  badgeRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },

  historyEmpty: {
    backgroundColor: Colors.bgCard, borderRadius: 14, padding: 20,
    alignItems: 'center',
  },
  historyEmptyText: { fontSize: 13, fontFamily: Fonts.regular, color: Colors.textFaint },
});
