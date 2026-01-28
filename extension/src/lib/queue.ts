import { getStorage, setStorage } from './storage';

/**
 * Offline Action Queue
 * Stores actions taken while offline to be retried later
 */

const QUEUE_KEY = 'offline_action_queue';

interface QueuedAction {
  id: string;
  type: 'SAVE_PROMPT' | 'UPDATE_PROMPT' | 'DELETE_PROMPT' | 'TRACK_USAGE';
  payload: any;
  timestamp: number;
}

/**
 * Add an action to the offline queue
 */
export async function queueAction(type: QueuedAction['type'], payload: any): Promise<void> {
  const queue = await getStorage<QueuedAction[]>(QUEUE_KEY as any) || [];
  
  const newAction: QueuedAction = {
    id: Math.random().toString(36).substring(7),
    type,
    payload,
    timestamp: Date.now(),
  };

  queue.push(newAction);
  await setStorage(QUEUE_KEY as any, queue);
  console.log(`[Prompt Copilot] Action queued: ${type}`);
}

/**
 * Get and clear the current queue
 */
export async function popQueue(): Promise<QueuedAction[]> {
  const queue = await getStorage<QueuedAction[]>(QUEUE_KEY as any) || [];
  await setStorage(QUEUE_KEY as any, []);
  return queue;
}

/**
 * Peek at the current queue
 */
export async function peekQueue(): Promise<QueuedAction[]> {
  return await getStorage<QueuedAction[]>(QUEUE_KEY as any) || [];
}
