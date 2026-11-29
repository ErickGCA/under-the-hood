import { useCallback, useState } from 'react';

const STORAGE_KEY = 'food-recsys-lab.lessons.progress.v1';

interface StoredProgress {
  completedSteps: string[];
  quizAnswers: Record<string, number>;
}

function readStoredProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { completedSteps: [], quizAnswers: {} };
    }
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : [],
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
    };
  } catch {
    return { completedSteps: [], quizAnswers: {} };
  }
}

function writeStoredProgress(next: StoredProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or restricted environment errors.
  }
}

export function useLessonProgress() {
  const [progress, setProgress] = useState<StoredProgress>(() => readStoredProgress());

  const toggleStep = useCallback((stepId: string) => {
    setProgress((prev) => {
      const exists = prev.completedSteps.includes(stepId);
      const completedSteps = exists
        ? prev.completedSteps.filter((id) => id !== stepId)
        : [...prev.completedSteps, stepId];
      const next: StoredProgress = { ...prev, completedSteps };
      writeStoredProgress(next);
      return next;
    });
  }, []);

  const answerQuiz = useCallback((trackId: string, optionIndex: number) => {
    setProgress((prev) => {
      const next: StoredProgress = {
        ...prev,
        quizAnswers: { ...prev.quizAnswers, [trackId]: optionIndex },
      };
      writeStoredProgress(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    const empty: StoredProgress = { completedSteps: [], quizAnswers: {} };
    writeStoredProgress(empty);
    setProgress(empty);
  }, []);

  return {
    completedSteps: progress.completedSteps,
    quizAnswers: progress.quizAnswers,
    toggleStep,
    answerQuiz,
    resetProgress,
  };
}
