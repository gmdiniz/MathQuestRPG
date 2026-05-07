import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../theme';

export const styles = StyleSheet.create({
  background: { flex: 1 },
  safe: { flex: 1 },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },

  mageImage: {
    width: 390,
    height: 450,
  },

  title: {
    marginTop: 8,
    fontSize: 44,
    fontFamily: Fonts.display,
    color: Colors.gold,
    textAlign: 'center',
    letterSpacing: 2,
  },
  body: {
    fontSize: 15,
    fontFamily: Fonts.regular,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 18,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 280,
  },

  actions: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },

  plankWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  plankText: {
    position: 'absolute',
    color: '#E8C870',
    fontFamily: Fonts.bold,
    fontSize: 17,
    letterSpacing: 2,
    textShadowColor: 'rgba(0,0,0,0.85)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});
