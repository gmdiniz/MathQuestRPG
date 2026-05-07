import React, { useRef } from 'react';
import {
  View, Text, Pressable, Image, ImageBackground,
  Animated, useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { styles } from './SplashScreen.styles';
import { t } from '../locales/pt-BR';

const MAGE_IMG = require('../../assets/full_size_mage.png');

const PLANK_XML = `<svg viewBox="0 0 380 142" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#1A0D2E"/>
      <stop offset="14%"  stop-color="#2C1545"/>
      <stop offset="28%"  stop-color="#1E0F35"/>
      <stop offset="42%"  stop-color="#351A50"/>
      <stop offset="56%"  stop-color="#1C0E32"/>
      <stop offset="70%"  stop-color="#2A1440"/>
      <stop offset="85%"  stop-color="#180C2A"/>
      <stop offset="100%" stop-color="#120820"/>
    </linearGradient>
    <pattern id="stoneGrain" x="0" y="0" width="380" height="8" patternUnits="userSpaceOnUse">
      <line x1="0" y1="1.5" x2="380" y2="2.2" stroke="#3D1E60" stroke-width="0.6" stroke-opacity="0.5"/>
      <line x1="0" y1="4"   x2="380" y2="3.5" stroke="#0D0618" stroke-width="0.4" stroke-opacity="0.45"/>
      <line x1="0" y1="6.5" x2="380" y2="7"   stroke="#4A2270" stroke-width="0.3" stroke-opacity="0.3"/>
    </pattern>
    <pattern id="stoneGrain2" x="0" y="0" width="90" height="100" patternUnits="userSpaceOnUse">
      <line x1="0"  y1="0" x2="90"  y2="100" stroke="#0A0415" stroke-width="0.5"  stroke-opacity="0.22"/>
      <line x1="30" y1="0" x2="120" y2="100" stroke="#2E1248" stroke-width="0.35" stroke-opacity="0.18"/>
      <line x1="60" y1="0" x2="150" y2="100" stroke="#0A0415" stroke-width="0.25" stroke-opacity="0.14"/>
    </pattern>
    <pattern id="rockTexture" x="0" y="0" width="12" height="10" patternUnits="userSpaceOnUse">
      <rect width="12" height="10" fill="none"/>
      <rect x="1" y="1" width="4" height="3" rx="1" fill="#3A1858" fill-opacity="0.18"/>
      <rect x="7" y="5" width="3" height="3" rx="1" fill="#0E0620" fill-opacity="0.2"/>
      <rect x="3" y="7" width="5" height="2" rx="1" fill="#2A1040" fill-opacity="0.15"/>
    </pattern>
    <linearGradient id="stoneSheen" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0%"   stop-color="#7050A0" stop-opacity="0.12"/>
      <stop offset="35%"  stop-color="#FFFFFF" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.25"/>
    </linearGradient>
    <radialGradient id="vignette" cx="50%" cy="50%" r="55%">
      <stop offset="55%"  stop-color="#000000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.55"/>
    </radialGradient>
    <linearGradient id="darkGoldV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#5C3D04"/>
      <stop offset="22%"  stop-color="#9A7010"/>
      <stop offset="45%"  stop-color="#4E3203"/>
      <stop offset="68%"  stop-color="#7A5A0C"/>
      <stop offset="100%" stop-color="#3A2602"/>
    </linearGradient>
    <linearGradient id="darkGoldH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#3A2602"/>
      <stop offset="18%"  stop-color="#8A6410"/>
      <stop offset="42%"  stop-color="#4E3203"/>
      <stop offset="65%"  stop-color="#9A7212"/>
      <stop offset="85%"  stop-color="#6A4C08"/>
      <stop offset="100%" stop-color="#3A2602"/>
    </linearGradient>
    <radialGradient id="rivet" cx="28%" cy="25%" r="72%">
      <stop offset="0%"   stop-color="#C0940E"/>
      <stop offset="40%"  stop-color="#7A5808"/>
      <stop offset="80%"  stop-color="#3E2A04"/>
      <stop offset="100%" stop-color="#1A1002"/>
    </radialGradient>
    <linearGradient id="dropShadow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#000000" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect x="36" y="118" width="308" height="14" rx="7" fill="url(#dropShadow)"/>

  <path d="M37,22 Q38,19 42,19 L338,19 Q342,19 343,22 L344,112 Q343,115 339,115 L41,115 Q37,115 36,112 Z" fill="url(#stone)"/>
  <path d="M37,22 Q38,19 42,19 L338,19 Q342,19 343,22 L344,112 Q343,115 339,115 L41,115 Q37,115 36,112 Z" fill="url(#stoneGrain)"  fill-opacity="0.65"/>
  <path d="M37,22 Q38,19 42,19 L338,19 Q342,19 343,22 L344,112 Q343,115 339,115 L41,115 Q37,115 36,112 Z" fill="url(#stoneGrain2)" fill-opacity="0.55"/>
  <path d="M37,22 Q38,19 42,19 L338,19 Q342,19 343,22 L344,112 Q343,115 339,115 L41,115 Q37,115 36,112 Z" fill="url(#rockTexture)" fill-opacity="0.7"/>
  <path d="M37,22 Q38,19 42,19 L338,19 Q342,19 343,22 L344,112 Q343,115 339,115 L41,115 Q37,115 36,112 Z" fill="url(#stoneSheen)"/>
  <path d="M37,22 Q38,19 42,19 L338,19 Q342,19 343,22 L344,112 Q343,115 339,115 L41,115 Q37,115 36,112 Z" fill="url(#vignette)"/>

  <ellipse cx="95"  cy="55" rx="22" ry="10" fill="#3A1A58" fill-opacity="0.22" transform="rotate(-8,95,55)"/>
  <ellipse cx="260" cy="80" rx="18" ry="8"  fill="#200A35" fill-opacity="0.28" transform="rotate(6,260,80)"/>
  <ellipse cx="180" cy="40" rx="14" ry="5"  fill="#2E1248" fill-opacity="0.2"  transform="rotate(2,180,40)"/>
  <ellipse cx="140" cy="90" rx="10" ry="6"  fill="#180830" fill-opacity="0.25" transform="rotate(-4,140,90)"/>
  <ellipse cx="300" cy="42" rx="12" ry="5"  fill="#3A1A58" fill-opacity="0.18" transform="rotate(10,300,42)"/>

  <path d="M155,26 Q157,45 153,68 Q151,80 156,100" fill="none" stroke="#0A0418" stroke-width="0.8" stroke-opacity="0.45"/>
  <path d="M225,85 Q228,95 224,108"           fill="none" stroke="#0A0418" stroke-width="0.6" stroke-opacity="0.35"/>
  <path d="M80,30 Q83,38 80,52"               fill="none" stroke="#0A0418" stroke-width="0.5" stroke-opacity="0.3"/>
  <line x1="260" y1="32" x2="265" y2="48" stroke="#0D0520" stroke-width="0.4" stroke-opacity="0.3"/>
  <line x1="310" y1="75" x2="315" y2="90" stroke="#0D0520" stroke-width="0.4" stroke-opacity="0.28"/>

  <ellipse cx="120" cy="35" rx="30" ry="6" fill="#7050B0" fill-opacity="0.07"/>
  <ellipse cx="270" cy="100" rx="25" ry="5" fill="#5030A0" fill-opacity="0.06"/>

  <rect x="34"  y="17"  width="312" height="6"   rx="2" fill="url(#darkGoldH)"/>
  <rect x="34"  y="111" width="312" height="6"   rx="2" fill="url(#darkGoldH)"/>
  <rect x="32"  y="17"  width="6"   height="100" rx="2" fill="url(#darkGoldV)"/>
  <rect x="342" y="17"  width="6"   height="100" rx="2" fill="url(#darkGoldV)"/>

  <rect x="42" y="27" width="296" height="80" rx="3" fill="none" stroke="#4E3203" stroke-width="0.7"  stroke-opacity="0.6"/>
  <rect x="44" y="29" width="292" height="76" rx="2" fill="none" stroke="#7A5A0C" stroke-width="0.35" stroke-opacity="0.35"/>

  <circle cx="50"  cy="37" r="6" fill="#2E1E04"/>
  <circle cx="50"  cy="37" r="5" fill="url(#rivet)"/>
  <circle cx="50"  cy="37" r="1.6" fill="#100A01" fill-opacity="0.7"/>
  <line x1="47.5" y1="37"   x2="52.5" y2="37"   stroke="#0E0800" stroke-width="0.7" stroke-opacity="0.55"/>
  <line x1="50"   y1="34.5" x2="50"   y2="39.5" stroke="#0E0800" stroke-width="0.7" stroke-opacity="0.55"/>

  <circle cx="330" cy="37" r="6" fill="#2E1E04"/>
  <circle cx="330" cy="37" r="5" fill="url(#rivet)"/>
  <circle cx="330" cy="37" r="1.6" fill="#100A01" fill-opacity="0.7"/>
  <line x1="327.5" y1="37"   x2="332.5" y2="37"   stroke="#0E0800" stroke-width="0.7" stroke-opacity="0.55"/>
  <line x1="330"   y1="34.5" x2="330"   y2="39.5" stroke="#0E0800" stroke-width="0.7" stroke-opacity="0.55"/>

  <circle cx="50"  cy="97" r="6" fill="#2E1E04"/>
  <circle cx="50"  cy="97" r="5" fill="url(#rivet)"/>
  <circle cx="50"  cy="97" r="1.6" fill="#100A01" fill-opacity="0.7"/>
  <line x1="47.5" y1="97"   x2="52.5" y2="97"   stroke="#0E0800" stroke-width="0.7" stroke-opacity="0.55"/>
  <line x1="50"   y1="94.5" x2="50"   y2="99.5" stroke="#0E0800" stroke-width="0.7" stroke-opacity="0.55"/>

  <circle cx="330" cy="97" r="6" fill="#2E1E04"/>
  <circle cx="330" cy="97" r="5" fill="url(#rivet)"/>
  <circle cx="330" cy="97" r="1.6" fill="#100A01" fill-opacity="0.7"/>
  <line x1="327.5" y1="97"   x2="332.5" y2="97"   stroke="#0E0800" stroke-width="0.7" stroke-opacity="0.55"/>
  <line x1="330"   y1="94.5" x2="330"   y2="99.5" stroke="#0E0800" stroke-width="0.7" stroke-opacity="0.55"/>

  <circle cx="35"  cy="67" r="3.5" fill="url(#rivet)"/>
  <circle cx="35"  cy="67" r="1"   fill="#100A01" fill-opacity="0.6"/>
  <circle cx="345" cy="67" r="3.5" fill="url(#rivet)"/>
  <circle cx="345" cy="67" r="1"   fill="#100A01" fill-opacity="0.6"/>

  <path d="M184,17 L190,12 L196,17" fill="#5C3D04" fill-opacity="0.85"/>
  <path d="M184,117 L190,122 L196,117" fill="#5C3D04" fill-opacity="0.85"/>
</svg>`;

// ─── PlankButton ──────────────────────────────────────────────
function PlankButton({ onPress, label }: { onPress: () => void; label: string }) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = useRef(new Animated.Value(1)).current;

  const btnWidth  = screenWidth - 48;
  const btnHeight = Math.round(btnWidth * 142 / 380);

  const pressIn = () =>
    Animated.timing(scale, { toValue: 0.96, duration: 70, useNativeDriver: true }).start();

  const pressOut = () =>
    Animated.spring(scale, { toValue: 1, friction: 4, tension: 40, useNativeDriver: true }).start();

  return (
    <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View style={[styles.plankWrap, { width: btnWidth, height: btnHeight, transform: [{ scale }] }]}>
        <SvgXml xml={PLANK_XML} width={btnWidth} height={btnHeight} />
        <Text style={styles.plankText}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

// ─── SplashScreen ─────────────────────────────────────────────
export function SplashScreen({ navigation }: any) {
  const goToApp = () => navigation.replace('MainApp');

  return (
    <ImageBackground
      source={require('../../assets/splash-background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Image source={MAGE_IMG} style={styles.mageImage} resizeMode="contain" />
          <Text style={styles.title}>{t.splash.title}</Text>
          <Text style={styles.body}>{t.splash.body}</Text>
        </View>

        <View style={styles.actions}>
          <PlankButton onPress={goToApp} label={t.splash.btnStart} />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}
