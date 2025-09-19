import { useCallback, useEffect, useState } from 'react';
import {
  DailyQuest,
  HighlightedComment,
  LeaderboardEntry,
  LeaderboardResponse,
  PetResponse,
  QuestCompletionRequest,
  QuestCompletionResponse,
  QuestResponse,
  SentimentSnapshot,
  SubPet,
} from '../../shared/types/api';

interface DashboardState {
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  pet: SubPet | null;
  sentiment: SentimentSnapshot | null;
  highlight: HighlightedComment | null;
  alerts: string[];
  quest: DailyQuest | null;
  leaderboard: LeaderboardEntry[];
  questMessage: string | null;
}

const initialState: DashboardState = {
  loading: true,
  refreshing: false,
  error: null,
  pet: null,
  sentiment: null,
  highlight: null,
  alerts: [],
  quest: null,
  leaderboard: [],
  questMessage: null,
};

export const useDashboard = () => {
  const [state, setState] = useState<DashboardState>(initialState);

  const fetchPet = useCallback(async (): Promise<SubPet | null> => {
    try {
      const res = await fetch('/api/pet');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data: PetResponse = await res.json();
      setState((prev) => ({
        ...prev,
        pet: data.pet,
        sentiment: data.sentiment,
        highlight: data.highlight,
        alerts: data.alerts,
        error: null,
      }));
      return data.pet;
    } catch (error) {
      console.error('Failed to fetch pet state', error);
      setState((prev) => ({
        ...prev,
        error: 'Unable to refresh pet right now',
      }));
    }
    return null;
  }, []);

  const fetchQuest = useCallback(async (): Promise<DailyQuest | null> => {
    try {
      const res = await fetch('/api/quest');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data: QuestResponse = await res.json();
      setState((prev) => ({
        ...prev,
        quest: data.quest,
      }));
      return data.quest;
    } catch (error) {
      console.error('Failed to fetch quest', error);
      setState((prev) => ({
        ...prev,
        error: 'Unable to load the daily quest',
      }));
    }
    return null;
  }, []);

  const fetchLeaderboard = useCallback(async (): Promise<LeaderboardEntry[] | null> => {
    try {
      const res = await fetch('/api/leaderboard');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data: LeaderboardResponse = await res.json();
      setState((prev) => ({
        ...prev,
        leaderboard: data.entries,
      }));
      return data.entries;
    } catch (error) {
      console.error('Failed to fetch leaderboard', error);
      setState((prev) => ({
        ...prev,
        error: 'Unable to load the leaderboard',
      }));
    }
    return null;
  }, []);

  const refreshAll = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, refreshing: true, error: null }));
    try {
      await Promise.all([fetchPet(), fetchQuest(), fetchLeaderboard()]);
    } finally {
      setState((prev) => ({ ...prev, loading: false, refreshing: false }));
    }
  }, [fetchPet, fetchQuest, fetchLeaderboard]);

  const refreshPet = useCallback(async () => {
    setState((prev) => ({ ...prev, error: null, refreshing: true }));
    try {
      await fetchPet();
    } finally {
      setState((prev) => ({ ...prev, refreshing: false }));
    }
  }, [fetchPet]);

  const completeQuest = useCallback(
    async (questId: string): Promise<QuestCompletionResponse | null> => {
      const payload: QuestCompletionRequest = { id: questId };
      setState((prev) => ({ ...prev, refreshing: true }));
      let result: QuestCompletionResponse | null = null;
      try {
        const res = await fetch('/api/quest/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data: QuestCompletionResponse = await res.json();
        setState((prev) => ({
          ...prev,
          quest: data.quest,
          questMessage: data.message,
        }));
        await Promise.all([fetchQuest(), fetchPet()]);
        result = data;
      } catch (error) {
        console.error('Failed to complete quest', error);
        setState((prev) => ({
          ...prev,
          questMessage: 'Quest completion failed—try again in a moment.',
        }));
      } finally {
        setState((prev) => ({ ...prev, refreshing: false }));
      }
      return result;
    },
    [fetchPet, fetchQuest]
  );

  const clearQuestMessage = useCallback(() => {
    setState((prev) => ({ ...prev, questMessage: null }));
  }, []);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  useEffect(() => {
    const interval = setInterval(() => {
      void fetchPet();
    }, 30000);
    return () => clearInterval(interval);
  }, [fetchPet]);

  return {
    ...state,
    refreshAll,
    refreshPet,
    completeQuest,
    clearQuestMessage,
  } as const;
};
