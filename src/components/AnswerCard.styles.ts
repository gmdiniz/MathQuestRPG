import { StyleSheet } from 'react-native';
import { Colors, Radius } from '../theme';

export const styles = StyleSheet.create({
  wrap: { alignSelf: 'stretch' },
  card: {
    borderRadius: Radius.md,
    borderWidth: 2,
    minHeight: 88,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
    position: 'relative',
  },
  cardDimmed: { opacity: 1 },
  number: {
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 34,
    textAlign: 'center',
  },
  keyLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  checkMark: {
    position: 'absolute',
    top: 8,
    right: 8,
    fontSize: 16,
    color: Colors.green,
  },
});
