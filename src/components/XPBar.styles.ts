import { StyleSheet } from 'react-native';
import { Colors, FontSize, Radius } from '../theme';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  level: {
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
  xpText: {
    fontSize: FontSize.sm,
  },
  track: {
    height: 8,
    backgroundColor: Colors.purpleBar,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.gold,
    borderRadius: Radius.full,
  },
});
