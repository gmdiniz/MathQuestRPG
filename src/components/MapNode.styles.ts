import { StyleSheet } from 'react-native';
import { Colors } from '../theme';

export const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 8, position: 'relative' },

  badge: {
    position: 'absolute', top: -36,
    backgroundColor: Colors.bgCard,
    paddingHorizontal: 14, paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1.5, borderColor: Colors.purple,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 6,
    elevation: 3,
    zIndex: 1,
  },
  badgeText: { fontSize: 11, fontWeight: '800', color: Colors.purpleMid },

  circle: {
    alignItems: 'center', justifyContent: 'center',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1, shadowRadius: 0,
    elevation: 6,
  },
  progressRing: { position: 'absolute', top: -6, left: -6 },

  label: {
    fontSize: 12, fontWeight: '700', color: Colors.bubbleText,
    textAlign: 'center', maxWidth: 130,
  },
  labelLocked: { color: Colors.textFaint },
});
