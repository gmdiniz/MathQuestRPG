import React from 'react';
import { ImageBackground, StyleSheet } from 'react-native';

type Props = { children: React.ReactNode };

export function ScreenBackground({ children }: Props) {
  return (
    <ImageBackground
      source={require('../../assets/grunge-paper-background.jpg')}
      style={styles.root}
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
