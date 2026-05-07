import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Switch,
  Pressable,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store';
import { styles } from './SettingsScreen.styles';
import { t } from '../locales/pt-BR';
import { ScreenBackground } from '../components/ScreenBackground';

function SectionHeader({ children }: { children: string }) {
  return <Text style={styles.sectionHeader}>{children}</Text>;
}

function Row({ children }: { children: React.ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

function RowLabel({ children }: { children: string }) {
  return <Text style={styles.rowLabel}>{children}</Text>;
}

export function SettingsScreen() {
  const navigation = useNavigation<any>();
  const player = useStore((s) => s.player);
  const setName = useStore((s) => s.setName);
  const setGender = useStore((s) => s.setGender);
  const setSound = useStore((s) => s.setSound);
  const setHaptics = useStore((s) => s.setHaptics);
  const resetProgress = useStore((s) => s.resetProgress);

  const [nameInput, setNameInput] = useState(player.name);

  const handleNameBlur = () => {
    const trimmed = nameInput.trim();
    if (trimmed.length > 0) setName(trimmed);
    else setNameInput(player.name);
  };

  const handleReset = () => {
    Alert.alert(
      t.settings.resetAlertTitle,
      t.settings.resetAlertMsg,
      [
        { text: t.common.cancel, style: 'cancel' },
        {
          text: t.settings.resetAlertConfirm,
          style: 'destructive',
          onPress: () => {
            resetProgress();
            navigation.goBack();
          },
        },
      ],
    );
  };

  return (
    <ScreenBackground>
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
          <Text style={styles.backBtn}>{t.common.back}</Text>
        </Pressable>
        <Text style={styles.headerTitle}>{t.settings.headerTitle}</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Identidade */}
        <SectionHeader>{t.settings.sectionIdentity}</SectionHeader>
        <View style={styles.card}>
          <Row>
            <RowLabel>{t.settings.labelName}</RowLabel>
            <TextInput
              style={styles.nameInput}
              value={nameInput}
              onChangeText={setNameInput}
              onBlur={handleNameBlur}
              maxLength={20}
              returnKeyType="done"
              placeholder={t.settings.placeholderName}
              placeholderTextColor="#B5ACC4"
            />
          </Row>

          <View style={styles.divider} />

          <View style={styles.genderRow}>
            <RowLabel>{t.settings.labelCharacter}</RowLabel>
            <View style={styles.genderToggle}>
              <Pressable
                style={[styles.genderBtn, player.gender === 'mago' && styles.genderBtnActive]}
                onPress={() => setGender('mago')}
              >
                <Text style={[styles.genderBtnText, player.gender === 'mago' && styles.genderBtnTextActive]}>
                  {t.settings.optionMago}
                </Text>
              </Pressable>
              <Pressable
                style={[styles.genderBtn, player.gender === 'maga' && styles.genderBtnActive]}
                onPress={() => setGender('maga')}
              >
                <Text style={[styles.genderBtnText, player.gender === 'maga' && styles.genderBtnTextActive]}>
                  {t.settings.optionMaga}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Preferências */}
        <SectionHeader>{t.settings.sectionPrefs}</SectionHeader>
        <View style={styles.card}>
          <Row>
            <RowLabel>{t.settings.labelSound}</RowLabel>
            <Switch
              value={player.sound}
              onValueChange={setSound}
              trackColor={{ false: '#D4CCE0', true: '#6D4AC9' }}
              thumbColor="#fff"
            />
          </Row>

          <View style={styles.divider} />

          <Row>
            <RowLabel>{t.settings.labelHaptics}</RowLabel>
            <Switch
              value={player.haptics}
              onValueChange={setHaptics}
              trackColor={{ false: '#D4CCE0', true: '#6D4AC9' }}
              thumbColor="#fff"
            />
          </Row>
        </View>

        {/* Progresso */}
        <SectionHeader>{t.settings.sectionProgress}</SectionHeader>
        <View style={styles.card}>
          <Pressable style={styles.resetBtn} onPress={handleReset}>
            <Text style={styles.resetBtnText}>{t.settings.resetBtn}</Text>
          </Pressable>
          <Text style={styles.resetHint}>{t.settings.resetHint}</Text>
        </View>

        {/* Sobre */}
        <SectionHeader>{t.settings.sectionAbout}</SectionHeader>
        <View style={styles.card}>
          <Row>
            <RowLabel>{t.settings.labelVersion}</RowLabel>
            <Text style={styles.versionText}>1.0.0</Text>
          </Row>
        </View>
      </ScrollView>
    </SafeAreaView>
    </ScreenBackground>
  );
}
