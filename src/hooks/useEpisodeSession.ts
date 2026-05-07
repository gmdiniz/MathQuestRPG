import { useState, useCallback, useRef } from 'react';
import { useStore } from '../store';
import { calculateXPGain } from '../game';
import type { Episode, ContentQuestion } from '../types/content';

export const FEEDBACK_DELAY = 4500;

export type EpisodeAnswerState = 'idle' | 'correct' | 'wrong' | 'timeout';

export interface UseEpisodeSessionReturn {
  question: ContentQuestion;
  questionIndex: number;
  total: number;
  lives: number;
  streak: number;
  sessionXP: number;
  answerState: EpisodeAnswerState;
  isSessionOver: boolean;
  isComplete: boolean;
  correctCount: number;
  streakMax: number;
  stars: number;
  handleAnswer: (selectedKey: string) => void;
  handleTimeout: () => void;
  restartSession: () => void;
}

const SESSION_QUESTION_COUNT = 10;

function sampleQuestions(pool: ContentQuestion[], n: number): ContentQuestion[] {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(n, pool.length));
}

function calcStars(correct: number, total: number): number {
  if (total === 0) return 0;
  if (correct === total) return 3;
  if (correct / total >= 0.8) return 2;
  return 1;
}

export function useEpisodeSession(episode: Episode): UseEpisodeSessionReturn {
  const [questions] = useState<ContentQuestion[]>(() =>
    sampleQuestions(episode.questions, SESSION_QUESTION_COUNT)
  );
  const total = questions.length;

  const addXP = useStore((s) => s.addXP);
  const storeIncrementStreak = useStore((s) => s.incrementStreak);
  const storeResetStreak = useStore((s) => s.resetStreak);
  const storeLoseLife = useStore((s) => s.loseLife);
  const startSessionStore = useStore((s) => s.startSession);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [answerState, setAnswerState] = useState<EpisodeAnswerState>('idle');
  const [lives, setLives] = useState(() => useStore.getState().player.lives);
  const [streak, setStreak] = useState(0);
  const [sessionXP, setSessionXP] = useState(0);
  const [isSessionOver, setIsSessionOver] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [streakMax, setStreakMax] = useState(0);
  const [stars, setStars] = useState(0);

  const lockedRef = useRef(false);

  const currentQuestion = questions[questionIndex];

  const nextQuestion = useCallback((newIndex: number) => {
    setAnswerState('idle');
    setQuestionIndex(newIndex);
    lockedRef.current = false;
  }, []);

  const handleCorrect = useCallback(
    (currentIndex: number, currentStreak: number, currentCorrect: number) => {
      const newStreak = currentStreak + 1;
      setStreak(newStreak);
      storeIncrementStreak();
      const gain = calculateXPGain(newStreak);
      setSessionXP((prev) => prev + gain);
      addXP(newStreak);
      setAnswerState('correct');

      const newCorrect = currentCorrect + 1;
      setCorrectCount(newCorrect);
      setStreakMax((prev) => Math.max(prev, newStreak));

      const nextIndex = currentIndex + 1;
      if (nextIndex >= total) {
        const finalStars = calcStars(newCorrect, total);
        setStars(finalStars);
        setTimeout(() => setIsComplete(true), FEEDBACK_DELAY);
      } else {
        setTimeout(() => nextQuestion(nextIndex), FEEDBACK_DELAY);
      }
    },
    [total, storeIncrementStreak, addXP, nextQuestion],
  );

  const handleWrong = useCallback(
    (currentIndex: number, currentLives: number, currentCorrect: number) => {
      const newLives = currentLives - 1;
      setLives(newLives);
      setStreak(0);
      storeLoseLife();
      storeResetStreak();
      setAnswerState('wrong');

      const nextIndex = currentIndex + 1;

      if (newLives <= 0) {
        const finalStars = calcStars(currentCorrect, total);
        setStars(finalStars);
        setTimeout(() => setIsSessionOver(true), FEEDBACK_DELAY);
      } else if (nextIndex >= total) {
        const finalStars = calcStars(currentCorrect, total);
        setStars(finalStars);
        setTimeout(() => setIsComplete(true), FEEDBACK_DELAY);
      } else {
        setTimeout(() => nextQuestion(nextIndex), FEEDBACK_DELAY);
      }
    },
    [total, storeLoseLife, storeResetStreak, nextQuestion],
  );

  const handleAnswer = useCallback(
    (selectedKey: string) => {
      if (lockedRef.current || answerState !== 'idle') return;
      lockedRef.current = true;

      if (selectedKey === currentQuestion.correct_answer) {
        handleCorrect(questionIndex, streak, correctCount);
      } else {
        handleWrong(questionIndex, lives, correctCount);
      }
    },
    [currentQuestion, answerState, questionIndex, streak, correctCount, lives, handleCorrect, handleWrong],
  );

  const handleTimeout = useCallback(() => {
    if (lockedRef.current || answerState !== 'idle') return;
    lockedRef.current = true;
    handleWrong(questionIndex, lives, correctCount);
  }, [answerState, questionIndex, lives, correctCount, handleWrong]);

  const restartSession = useCallback(() => {
    startSessionStore();
    setQuestionIndex(0);
    setLives(useStore.getState().player.lives);
    setStreak(0);
    setSessionXP(0);
    setAnswerState('idle');
    setIsSessionOver(false);
    setIsComplete(false);
    setCorrectCount(0);
    setStreakMax(0);
    setStars(0);
    lockedRef.current = false;
  }, [startSessionStore]);

  return {
    question: currentQuestion,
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
  };
}
