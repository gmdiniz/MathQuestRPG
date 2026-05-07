import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenBackground } from '../components/ScreenBackground';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Mascot } from '../components/Mascot';
import { AnswerCard } from '../components/AnswerCard';
import { HeartLife } from '../components/HeartLife';
import { useEpisodeSession, FEEDBACK_DELAY } from '../hooks/useEpisodeSession';
import { useTimer } from '../hooks/useTimer';
import { useStore } from '../store';
import { MAX_LIVES, LIFE_RESTORE_MS } from '../game';
import { ITEMS, ITEM_SLOTS, ItemId } from '../game/items';
import { getEpisodeById, AVAILABLE_WORLDS, getCurrentEpisode } from '../content';
import type { Episode } from '../types/content';
import { Colors } from '../theme';
import { slot, over, nl, hud, footer, styles } from './SessionScreen.styles';
import { t } from '../locales/pt-BR';

const TIMER_DURATION = 20;

// ─── ItemSlot ─────────────────────────────────────────────────
function ItemSlot({ icon, count, tint, bg, active, empty, onPress, disabled }: {
  icon: string; count: number; tint: string; bg: string;
  active?: boolean; empty?: boolean; onPress?: () => void; disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        slot.wrap,
        { backgroundColor: bg, borderColor: tint },
        empty && slot.wrapEmpty,
        (!empty && (disabled || pressed)) && { opacity: 0.55 },
      ]}
    >
      <Text style={{ fontSize: 22 }}>{icon}</Text>
      <View style={slot.badge}>
        <Text style={slot.badgeText}>{count}</Text>
      </View>
      {active && <View style={[slot.ring, { borderColor: tint }]} />}
    </Pressable>
  );
}

// ─── GameOverOverlay ───────────────────────────────────────────
function GameOverOverlay({ sessionXP, hasLives, onRestart, onHome }: {
  sessionXP: number; hasLives: boolean; onRestart: () => void; onHome: () => void;
}) {
  return (
    <View style={over.backdrop}>
      <View style={over.card}>
        <Text style={over.emoji}>💀</Text>
        <Text style={over.title}>{t.session.gameOverTitle}</Text>
        <Text style={over.sub}>{t.session.gameOverXP(sessionXP)}</Text>
        {hasLives ? (
          <Pressable style={over.btnPrimary} onPress={onRestart}>
            <Text style={over.btnPrimaryText}>{t.session.gameOverRetry}</Text>
          </Pressable>
        ) : (
          <View style={[over.btnPrimary, { backgroundColor: '#B5ACC4' }]}>
            <Text style={over.btnPrimaryText}>{t.session.gameOverNoLives}</Text>
          </View>
        )}
        <Pressable style={over.btnGhost} onPress={onHome}>
          <Text style={over.btnGhostText}>{t.common.backToHome}</Text>
        </Pressable>
      </View>
    </View>
  );
}

// ─── NoLivesView ──────────────────────────────────────────────
function NoLivesView({ livesLastLostAt }: { livesLastLostAt: number }) {
  const navigation = useNavigation<any>();

  const calcRemaining = () => {
    if (livesLastLostAt === 0) return 0;
    const elapsed = Date.now() - livesLastLostAt;
    return Math.max(0, LIFE_RESTORE_MS - (elapsed % LIFE_RESTORE_MS));
  };

  const [remaining, setRemaining] = useState(calcRemaining);

  useEffect(() => {
    const id = setInterval(() => setRemaining(calcRemaining()), 1000);
    return () => clearInterval(id);
  }, [livesLastLostAt]);

  const totalSecs = Math.ceil(remaining / 1000);
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  const countdown = `${mins}:${String(secs).padStart(2, '0')}`;

  return (
    <View style={nl.root}>
      <Text style={nl.emoji}>💔</Text>
      <Text style={nl.title}>{t.session.noLivesTitle}</Text>
      <Text style={nl.sub}>
        {t.session.noLivesSub}{'\n'}
        <Text style={nl.countdown}>{countdown}</Text>
      </Text>
      <Text style={nl.hint}>{t.session.noLivesHint}</Text>
      <Pressable style={nl.btn} onPress={() => navigation.navigate('Home')}>
        <Text style={nl.btnText}>{t.common.backToHome}</Text>
      </Pressable>
    </View>
  );
}

// ─── SessionContent ────────────────────────────────────────────
function SessionContent({ episode, episodeId }: { episode: Episode; episodeId: string }) {
  const navigation = useNavigation<any>();
  const player = useStore((s) => s.player);
  const session = useStore((s) => s.session);
  const endSessionStore = useStore((s) => s.endSession);
  const completeEpisode = useStore((s) => s.completeEpisode);
  const storeUseItem = useStore((s) => s.useItem);
  const addStarterKit = useStore((s) => s.addStarterKit);

  const [isPaused, setIsPaused] = useState(false);
  const [eliminatedKeys, setEliminatedKeys] = useState<string[]>([]);
  const [fillInValue, setFillInValue] = useState('');
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const answerStateRef = useRef<string>('idle');

  useEffect(() => { addStarterKit(); }, []);

  const {
    question,
    questionIndex,
    total,
    lives,
    streak,
    sessionXP,
    answerState,
    isSessionOver,
    isComplete,
    correctCount,
    streakMax,
    stars,
    handleAnswer,
    handleTimeout,
    restartSession,
  } = useEpisodeSession(episode);

  useEffect(() => {
    if (!isComplete) return;
    completeEpisode(episodeId, stars);
    endSessionStore({
      episodeName: episode.episode_name,
      xp: sessionXP,
      correct: correctCount,
      total,
      stars,
      date: new Date().toISOString().split('T')[0],
      perfect: correctCount === total,
    });
    navigation.getParent()?.navigate('Result', {
      sessionXP,
      correctCount,
      total,
      episodeId,
      stars,
      streakMax,
    });
  }, [isComplete]);

  const [timerSecs, setTimerSecs] = useState(TIMER_DURATION);

  const { progress: timerProgress, start: startTimer, stop: stopTimer, resume: resumeTimer } = useTimer({
    duration: TIMER_DURATION,
    onTick: setTimerSecs,
    onExpire: handleTimeout,
  });

  useEffect(() => {
    answerStateRef.current = answerState;
  }, [answerState]);

  // Reiniciar timer e estado local ao trocar de questão
  useEffect(() => {
    setTimerSecs(TIMER_DURATION);
    startTimer();
    setEliminatedKeys([]);
    setFillInValue('');
    setIsPaused(false);
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
      pauseTimeoutRef.current = null;
    }
  }, [questionIndex]);

  useEffect(() => {
    if (answerState !== 'idle') {
      stopTimer();
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
        pauseTimeoutRef.current = null;
      }
      setIsPaused(false);
    }
  }, [answerState]);

  // Barra de countdown do feedback
  const feedbackProgress = useSharedValue(1);

  useEffect(() => {
    if (answerState !== 'idle') {
      feedbackProgress.value = 1;
      feedbackProgress.value = withTiming(0, { duration: FEEDBACK_DELAY });
    } else {
      feedbackProgress.value = 1;
    }
  }, [answerState]);

  const timerBarStyle = useAnimatedStyle(() => ({
    width: `${timerProgress.value * 100}%` as any,
  }));

  const feedbackBarStyle = useAnimatedStyle(() => ({
    width: `${feedbackProgress.value * 100}%` as any,
  }));

  const handleItemUse = useCallback((itemId: string) => {
    if (answerState !== 'idle' || (player.inventory[itemId] ?? 0) === 0) return;
    storeUseItem(itemId);

    switch (itemId) {
      case 'time_pause':
        if (!isPaused) {
          setIsPaused(true);
          stopTimer();
          pauseTimeoutRef.current = setTimeout(() => {
            setIsPaused(false);
            if (answerStateRef.current === 'idle') resumeTimer();
          }, 5000);
        }
        break;
      case 'dica': {
        if (question.type !== 'fill_in') {
          const wrongKeys = question.options
            .map((o) => o.key)
            .filter((k) => k !== question.correct_answer && !eliminatedKeys.includes(k));
          setEliminatedKeys((prev) => [...prev, ...wrongKeys.slice(0, 2)]);
        }
        break;
      }
    }
  }, [answerState, player.inventory, isPaused, storeUseItem, stopTimer, resumeTimer, question, eliminatedKeys]);

  const handleFillInSubmit = useCallback(() => {
    const trimmed = fillInValue.trim();
    if (!trimmed || answerState !== 'idle') return;
    handleAnswer(trimmed);
  }, [fillInValue, answerState, handleAnswer]);

  const isUrgent = timerSecs <= 8;
  const isCorrect = answerState === 'correct';
  const isAnswered = answerState !== 'idle';
  const questionNum = Math.min(questionIndex + 1, total);

  const mascotMood =
    answerState === 'wrong' ? 'sad'
    : streak >= 5 ? 'excited'
    : streak >= 2 ? 'happy'
    : 'cast';

  // Quando respondido mostra o feedback educacional do JSON; em idle, mostra estado do jogo
  const bubbleText = isAnswered
    ? question.feedback
    : streak >= 3 ? t.session.bubbleCombo(streak)
    : t.session.bubbleIdle;

  const isFillIn = question.type === 'fill_in';

  // Grid adaptativo: coluna única para respostas longas
  const isLongAnswer = question.options.some(o => String(o.value).length > 20);

  return (
    <>
      {/* ── CombatHUD ── */}
      <View style={hud.root}>
        <View style={hud.row}>
          <Pressable onPress={() => navigation.navigate('Home')} hitSlop={12}>
            <Text style={hud.exitIcon}>{t.common.close}</Text>
          </Pressable>
          <View style={hud.progressBg}>
            <View style={[hud.progressFill, { width: `${(questionNum / total) * 100}%` as any }]} />
          </View>
          <Text style={hud.count}>{questionNum}/{total}</Text>
        </View>

        <View style={hud.row}>
          <View style={[hud.timerBox, isUrgent && hud.timerBoxUrgent]}>
            <Text style={{ fontSize: 20 }}>{isUrgent ? '⏰' : '⏳'}</Text>
            <View style={hud.timerBarBg}>
              <Animated.View
                style={[
                  hud.timerBarFill,
                  timerBarStyle,
                  { backgroundColor: isUrgent ? '#C64545' : '#E8B53A' },
                ]}
              />
            </View>
            <Text style={[hud.timerNum, isUrgent && hud.timerNumUrgent]}>
              0:{String(Math.max(timerSecs, 0)).padStart(2, '0')}
            </Text>
          </View>

          <View style={hud.livesBox}>
            <HeartLife lives={lives} max={MAX_LIVES} size={36} />
          </View>
        </View>
      </View>

      {/* ── Body ── */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.body}>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Mago + balão acima do enunciado */}
            <View style={styles.mascotRow}>
              <Mascot mood={mascotMood} size={88} />
              <View style={styles.bubble}>
                <View style={styles.bubbleTail} />
                <Text style={styles.bubbleText}>{bubbleText}</Text>
                {isAnswered && (
                  <View style={styles.feedbackBarBg}>
                    <Animated.View
                      style={[
                        styles.feedbackBarFill,
                        feedbackBarStyle,
                        { backgroundColor: isCorrect ? Colors.green : Colors.red },
                      ]}
                    />
                  </View>
                )}
              </View>
            </View>

            {/* Enunciado — largura total */}
            <Text style={styles.runeLabel}>
              {t.session.episodeLabel(episode.episode_name)}
            </Text>
            <Text
              style={styles.questionTitle}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={4}
            >
              {question.statement}
            </Text>

            {/* Respostas: grid 2×2 ou coluna */}
            {!isFillIn && (
              <View style={isLongAnswer ? styles.gridColumn : styles.gridRow}>
                {question.options.map((opt) => (
                  <View key={opt.key} style={isLongAnswer ? styles.gridItemFull : styles.gridItemHalf}>
                    <AnswerCard
                      value={opt.value}
                      keyLabel={opt.key}
                      onPress={() => handleAnswer(opt.key)}
                      state={answerState}
                      isCorrectAnswer={opt.key === question.correct_answer}
                      disabled={isAnswered || eliminatedKeys.includes(opt.key)}
                      eliminated={!isAnswered && eliminatedKeys.includes(opt.key)}
                    />
                  </View>
                ))}
              </View>
            )}

            {/* Resposta: preenchimento livre */}
            {isFillIn && (
              <View style={styles.fillInContainer}>
                <TextInput
                  style={[
                    styles.fillInInput,
                    isAnswered && { opacity: 0.6 },
                  ]}
                  value={fillInValue}
                  onChangeText={setFillInValue}
                  placeholder={t.session.fillInPlaceholder}
                  keyboardType="numeric"
                  editable={!isAnswered}
                  returnKeyType="done"
                  onSubmitEditing={handleFillInSubmit}
                  autoFocus={false}
                />
                <Pressable
                  style={[styles.fillInBtn, isAnswered && { opacity: 0.5 }]}
                  onPress={handleFillInSubmit}
                  disabled={isAnswered}
                >
                  <Text style={styles.fillInBtnText}>{t.session.confirm}</Text>
                </Pressable>
              </View>
            )}
          </ScrollView>

          {/* Perks flutuantes — centro inferior */}
          <View style={styles.itemSlots}>
            {ITEM_SLOTS.map((id) => {
              const item = ITEMS[id as ItemId];
              const count = player.inventory[id] ?? 0;
              const isShieldActive = id === 'shield' && session.shieldActive;
              return (
                <ItemSlot
                  key={id}
                  icon={item.icon}
                  count={count}
                  tint={item.tint}
                  bg={item.bg}
                  active={isShieldActive}
                  empty={count === 0}
                  onPress={() => handleItemUse(id)}
                  disabled={count === 0 || answerState !== 'idle'}
                />
              );
            })}
          </View>

          {isPaused && !isAnswered && (
            <View style={styles.pauseBanner}>
              <Text style={styles.pauseText}>{t.session.pauseBanner}</Text>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>

      {/* ── Footer — correto/errado + XP ── */}
      {isAnswered && (
        <View style={[footer.root, { backgroundColor: isCorrect ? '#D9F2E5' : '#FCEBEB' }]}>
          <View style={footer.feedback}>
            <View style={[footer.iconWrap, { backgroundColor: isCorrect ? '#2EAB7C' : '#E24B4A' }]}>
              <Text style={{ fontSize: 20, color: '#fff' }}>{isCorrect ? '✓' : '✕'}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[footer.feedbackTitle, { color: isCorrect ? '#1F8A60' : '#A53030' }]}>
                {isCorrect ? t.session.feedbackCorrect : t.session.feedbackWrong}
              </Text>
              {isCorrect && (
                <Text style={[footer.feedbackSub, { color: '#1F8A60' }]}>
                  {t.session.feedbackXP(Math.min(streak, 5) * 10, streak)}
                </Text>
              )}
            </View>
          </View>
        </View>
      )}

      {/* ── Game over overlay ── */}
      {isSessionOver && (
        <GameOverOverlay
          sessionXP={sessionXP}
          hasLives={player.lives > 0}
          onRestart={restartSession}
          onHome={() => navigation.navigate('Home')}
        />
      )}
    </>
  );
}

// ─── SessionScreen ─────────────────────────────────────────────
export function SessionScreen() {
  const player = useStore((s) => s.player);
  const checkLivesRestoration = useStore((s) => s.checkLivesRestoration);
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  useEffect(() => { checkLivesRestoration(); }, []);

  const completedEpisodes = player.completedEpisodes ?? [];

  const episodeId: string = route.params?.episodeId ?? (() => {
    const world = AVAILABLE_WORLDS[0];
    const ep = world ? getCurrentEpisode(world, completedEpisodes) : undefined;
    return ep?.episode_id ?? '1.1.1';
  })();

  const episode = getEpisodeById(episodeId);

  if (player.lives === 0) {
    return (
      <ScreenBackground>
        <SafeAreaView style={styles.safe} edges={['top']}>
          <NoLivesView livesLastLostAt={player.livesLastLostAt} />
        </SafeAreaView>
      </ScreenBackground>
    );
  }

  if (!episode) {
    return (
      <ScreenBackground>
        <SafeAreaView style={styles.safe} edges={['top']}>
          <View style={nl.root}>
            <Text style={nl.emoji}>😕</Text>
            <Text style={nl.title}>Episódio não encontrado</Text>
            <Pressable style={nl.btn} onPress={() => navigation.navigate('Home')}>
              <Text style={nl.btnText}>{t.common.backToHome}</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </ScreenBackground>
    );
  }

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <SessionContent episode={episode} episodeId={episodeId} />
      </SafeAreaView>
    </ScreenBackground>
  );
}
