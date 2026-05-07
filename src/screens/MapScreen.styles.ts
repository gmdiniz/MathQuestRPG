import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../theme';

export const ss = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 16,
    paddingHorizontal: 20, paddingVertical: 10,
    backgroundColor: Colors.bgCard,
    borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  icon: { fontSize: 18 },
  value: { fontSize: 16, fontFamily: Fonts.bold, color: Colors.ink },
});

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },

  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 20, paddingVertical: 16,
  },
  headerText: { flex: 1 },
  worldLabel: { fontSize: 11, fontFamily: Fonts.bold, letterSpacing: 1, color: 'rgba(255,255,255,0.75)' },
  worldName: { fontSize: 17, fontFamily: Fonts.bold, color: Colors.bgCard, marginTop: 1 },
  progressBadge: {
    width: 64, height: 64,
    alignItems: 'center', justifyContent: 'center',
  },
  progressBadgeText: { fontSize: 13, fontFamily: Fonts.bold, color: Colors.ink },

  scroll: { flex: 1 },
  scrollContent: { paddingTop: 16, paddingBottom: 48 },

  journeySection: { marginBottom: 24 },
  journeyHeader: { paddingHorizontal: 20, paddingVertical: 12, marginBottom: 4 },
  journeyNumber: {
    fontSize: 10, fontFamily: Fonts.bold, letterSpacing: 1.5,
    color: Colors.textFaint, textTransform: 'uppercase', marginBottom: 2,
  },
  journeyName: { fontSize: 18, fontFamily: Fonts.bold, color: Colors.ink },
  journeyTheme: { fontSize: 13, fontFamily: Fonts.regular, color: Colors.textMuted, marginTop: 2 },

  episodeRow: { paddingHorizontal: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  episodeNode: { width: 72, alignItems: 'center', gap: 4 },
  episodeCircle: {
    width: 56, height: 56, borderRadius: 28,
    alignItems: 'center', justifyContent: 'center', borderWidth: 2,
  },
  episodeCircleDone: { backgroundColor: Colors.purple, borderColor: Colors.purple },
  episodeCircleCurrent: {
    backgroundColor: Colors.bgCard, borderColor: Colors.purple,
    shadowColor: Colors.purple,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35, shadowRadius: 8, elevation: 5,
  },
  episodeCircleLocked: {
    backgroundColor: 'rgba(122,90,46,0.08)', borderColor: 'rgba(122,90,46,0.2)',
  },
  episodeIcon: { fontSize: 22 },
  episodeLabel: {
    fontSize: 10, fontFamily: Fonts.regular, color: Colors.textMuted,
    textAlign: 'center', lineHeight: 13,
  },
  episodeLabelCurrent: { color: Colors.purple },
  episodeLabelLocked: { color: Colors.textDisabled },

  starsRow: { flexDirection: 'row', gap: 1 },
  starFilled: { fontSize: 10, color: Colors.gold },
  starEmpty: { fontSize: 10, color: 'rgba(122,90,46,0.2)' },

  sectionDivider: {
    marginHorizontal: 20, marginBottom: 20,
    height: 1, backgroundColor: 'rgba(122,90,46,0.12)',
  },

  comingSoonSection: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  comingSoonTitle: {
    fontSize: 11, fontFamily: Fonts.bold, letterSpacing: 1.5,
    color: Colors.textFaint, textTransform: 'uppercase', marginBottom: 12,
  },
  worldLocked: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: 'rgba(122,90,46,0.07)',
    borderRadius: 16, padding: 16, marginBottom: 10,
    borderWidth: 1, borderColor: 'rgba(122,90,46,0.12)',
  },
  worldLockedIconBox: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: 'rgba(122,90,46,0.1)',
    alignItems: 'center', justifyContent: 'center',
  },
  worldLockedIcon: { fontSize: 22 },
  worldLockedGrade: {
    fontSize: 11, fontFamily: Fonts.bold, letterSpacing: 1,
    color: Colors.textFaint, textTransform: 'uppercase',
  },
  worldLockedName: { fontSize: 15, fontFamily: Fonts.regular, color: Colors.textMuted, marginTop: 2 },
  worldLockedBadge: {
    marginLeft: 'auto',
    backgroundColor: 'rgba(122,90,46,0.12)',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999,
  },
  worldLockedBadgeText: { fontSize: 11, fontFamily: Fonts.regular, color: Colors.textFaint },
});
