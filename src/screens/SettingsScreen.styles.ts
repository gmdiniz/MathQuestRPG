import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../theme';

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 14,
    backgroundColor: Colors.bgCard,
    borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  backBtn: { fontSize: 22, color: Colors.purple },
  headerTitle: { fontSize: 16, fontFamily: Fonts.bold, color: Colors.ink },

  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 32 },

  sectionHeader: {
    fontSize: 11, fontFamily: Fonts.bold, letterSpacing: 1,
    color: Colors.textFaint, textTransform: 'uppercase',
    paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8,
  },

  card: {
    backgroundColor: Colors.bgCard, marginHorizontal: 20,
    borderRadius: 16, overflow: 'hidden',
    borderWidth: 1, borderColor: Colors.purpleBorder,
  },

  row: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  rowLabel: { fontSize: 15, fontFamily: Fonts.regular, color: Colors.ink },
  divider: { height: 1, backgroundColor: Colors.purpleBorder, marginHorizontal: 16 },

  nameInput: {
    fontSize: 15, color: Colors.ink, fontFamily: Fonts.regular,
    textAlign: 'right', minWidth: 120, maxWidth: 180,
  },

  genderRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  genderToggle: { flexDirection: 'row', gap: 8 },
  genderBtn: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 10, borderWidth: 1.5, borderColor: Colors.purpleBar,
    backgroundColor: Colors.bgMain,
  },
  genderBtnActive: { borderColor: Colors.purple, backgroundColor: Colors.purpleLight },
  genderBtnText: { fontSize: 13, fontFamily: Fonts.regular, color: Colors.textFaint },
  genderBtnTextActive: { color: Colors.purpleMid },

  resetBtn: {
    marginHorizontal: 16, marginTop: 14, marginBottom: 8,
    backgroundColor: Colors.redLight, borderRadius: 12,
    paddingVertical: 14, alignItems: 'center',
    borderWidth: 1, borderColor: '#F5C5C5',
  },
  resetBtnText: { fontSize: 15, fontFamily: Fonts.bold, color: Colors.red },
  resetHint: {
    fontSize: 12, fontFamily: Fonts.regular, color: Colors.textFaint, textAlign: 'center',
    paddingHorizontal: 16, paddingBottom: 14, lineHeight: 18,
  },

  versionText: { fontSize: 14, fontFamily: Fonts.regular, color: Colors.textFaint },
});
