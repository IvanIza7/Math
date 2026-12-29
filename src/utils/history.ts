import { supabase } from '../config/supabase';

export interface ChallengeAttempt {
  id: string; // unique ID for the attempt
  challengeId: string; // e.g. "VOL-01", "desafio-1", "preset-1"
  type: 'quiz' | 'arena' | 'asedio' | 'practice';
  title: string;
  timeSeconds: number;
  score: number;
  maxScore: number;
  date: number; // timestamp in ms
}

const LOCAL_HISTORY_KEY = 'arena_challenge_history_v1';

async function getStorageKey(): Promise<string> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    return user ? `${LOCAL_HISTORY_KEY}_${user.id}` : `${LOCAL_HISTORY_KEY}_guest`;
  } catch {
    return `${LOCAL_HISTORY_KEY}_guest`;
  }
}

function readLocalHistory(key: string): ChallengeAttempt[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalHistory(key: string, items: ChallengeAttempt[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items.slice(0, 300)));
  } catch {
    // ignore storage quota issues
  }
}

export async function getChallengeHistory(): Promise<ChallengeAttempt[]> {
  const storageKey = await getStorageKey();
  const localItems = readLocalHistory(storageKey);

  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return localItems.sort((a, b) => b.date - a.date);
    }

    const { data, error } = await supabase
      .from('challenge_attempts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(200);

    if (error || !data) {
      return localItems.sort((a, b) => b.date - a.date);
    }

    const remoteItems: ChallengeAttempt[] = data.map((row) => ({
      id: row.id,
      challengeId: row.challenge_id,
      type: row.type,
      title: row.title,
      timeSeconds: Number(row.time_seconds) || 0,
      score: Number(row.score) || 0,
      maxScore: Number(row.max_score) || 5,
      date: new Date(row.created_at).getTime(),
    }));

    // Merge remote and local, preferring local exact sub-second timing when matching the same run
    const merged: ChallengeAttempt[] = [...localItems];
    for (const remote of remoteItems) {
      const existsLocally = merged.some(
        (loc) =>
          loc.id === remote.id ||
          (loc.challengeId === remote.challengeId &&
            loc.score === remote.score &&
            Math.abs(loc.date - remote.date) < 10000)
      );
      if (!existsLocally) {
        merged.push(remote);
      }
    }

    return merged.sort((a, b) => b.date - a.date);
  } catch (e) {
    console.error('Failed to get history', e);
    return localItems.sort((a, b) => b.date - a.date);
  }
}

export async function saveChallengeAttempt(
  attempt: Omit<ChallengeAttempt, 'id' | 'date'> & { completedAll?: boolean }
) {
  // Never save aborted / incomplete runs
  if (attempt.completedAll === false) return;
  if (!attempt.maxScore || attempt.maxScore <= 0) return;

  const storageKey = await getStorageKey();
  const now = Date.now();
  const localEntry: ChallengeAttempt = {
    id: `run-${now}-${Math.random().toString(36).slice(2, 7)}`,
    challengeId: attempt.challengeId,
    type: attempt.type,
    title: attempt.title,
    timeSeconds: Math.max(0.01, Number(attempt.timeSeconds.toFixed(2))),
    score: attempt.score,
    maxScore: attempt.maxScore,
    date: now,
  };

  const existing = readLocalHistory(storageKey);
  writeLocalHistory(storageKey, [localEntry, ...existing]);

  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from('challenge_attempts').insert([
      {
        user_id: user.id,
        challenge_id: attempt.challengeId,
        type: attempt.type,
        title: attempt.title,
        time_seconds: Math.max(1, Math.round(attempt.timeSeconds)),
        score: attempt.score,
        max_score: attempt.maxScore,
      },
    ]);

    if (error) {
      console.error('Error saving challenge attempt to Supabase:', error);
    }
  } catch (e) {
    console.error('Failed to save attempt', e);
  }
}
