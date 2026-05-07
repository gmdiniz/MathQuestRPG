import { useState, useCallback, useRef } from 'react';
import { useStore } from '../store';
import { generateQuestion, Question, ELOS } from '../game';

export type AnswerState = 'idle' | 'correct' | 'wrong' | 'timeout';

const QUESTIONS_PER_SESSION = 10;

interface UseSessionReturn {
  question: Question;
  lives: number;
  streak: number;
  sessionXP: number;
  timerSeconds: number;
  answerState: AnswerState;
  isSessionOver: boolean;
  isComplete: boolean;
  questionsAnswered: number;
  correctCount: number;
  streakMax: number;
  handleAnswer: (option: number) => void;
  handleTimeout: () => void;
  restartSession: () => void;
}

export function useSession(eloId: number = 1): UseSessionReturn {
  const elo = ELOS.find((e) => e.id === eloId) ?? ELOS[0];

  const addXP = useStore((s) => s.addXP);
  const storeIncrementStreak = useStore((s) => s.incrementStreak);
  const storeResetStreak = useStore((s) => s.resetStreak);
  const storeLoseLife = useStore((s) => s.loseLife);
  const startSessionStore = useStore((s) => s.startSession);

  const [question, setQuestion] = useState<Question>(() => generateQuestion(elo));
  const [lives, setLives] = useState(() => useStore.getState().player.lives);
  const [streak, setStreak] = useState(0);
  const [sessionXP, setSessionXP] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(15);
  const [answerState, setAnswerState] = useState<AnswerState>('idle');
  const [isSessionOver, setIsSessionOver] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streakMax, setStreakMax] = useState(0);

  const lockedRef = useRef(false);

  const nextQuestion = useCallback(() => {
    setQuestion(generateQuestion(elo));
    setAnswerState('idle');
    setTimerSeconds(15);
    lockedRef.current = false;
  }, [elo]);

  const handleCorrect = useCallback(() => {
    const newStreak = streak + 1;
    setStreak(newStreak);
    storeIncrementStreak();
    const gain = Math.min(newStreak, 5) * 10;
    setSessionXP((prev) => prev + gain);
    addXP(newStreak);
    setAnswerState('correct');

    const newQA = questionsAnswered + 1;
    setQuestionsAnswered(newQA);
    setCorrectCount((prev) => prev + 1);
    setStreakMax((prev) => Math.max(prev, newStreak));

    if (newQA >= QUESTIONS_PER_SESSION) {
      setTimeout(() => setIsComplete(true), 900);
    } else {
      setTimeout(nextQuestion, 900);
    }
  }, [streak, questionsAnswered, storeIncrementStreak, addXP, nextQuestion]);

  const handleWrong = useCallback(() => {
    const newLives = lives - 1;
    setLives(newLives);
    setStreak(0);
    storeLoseLife();
    storeResetStreak();
    setAnswerState('wrong');

    const newQA = questionsAnswered + 1;
    setQuestionsAnswered(newQA);

    if (newLives <= 0) {
      setTimeout(() => setIsSessionOver(true), 1000);
    } else if (newQA >= QUESTIONS_PER_SESSION) {
      setTimeout(() => setIsComplete(true), 1000);
    } else {
      setTimeout(nextQuestion, 900);
    }
  }, [lives, questionsAnswered, storeLoseLife, storeResetStreak, nextQuestion]);

  const handleAnswer = useCallback(
    (option: number) => {
      if (lockedRef.current || answerState !== 'idle') return;
      lockedRef.current = true;
      if (option === question.answer) {
        handleCorrect();
      } else {
        handleWrong();
      }
    },
    [question, answerState, handleCorrect, handleWrong],
  );

  const handleTimeout = useCallback(() => {
    if (lockedRef.current || answerState !== 'idle') return;
    lockedRef.current = true;
    handleWrong();
  }, [answerState, handleWrong]);

  const restartSession = useCallback(() => {
    startSessionStore();
    setQuestion(generateQuestion(elo));
    setLives(useStore.getState().player.lives);
    setStreak(0);
    setSessionXP(0);
    setTimerSeconds(15);
    setAnswerState('idle');
    setIsSessionOver(false);
    setIsComplete(false);
    setQuestionsAnswered(0);
    setCorrectCount(0);
    setStreakMax(0);
    lockedRef.current = false;
  }, [elo, startSessionStore]);

  return {
    question,
    lives,
    streak,
    sessionXP,
    timerSeconds,
    answerState,
    isSessionOver,
    isComplete,
    questionsAnswered,
    correctCount,
    streakMax,
    handleAnswer,
    handleTimeout,
    restartSession,
  };
}
