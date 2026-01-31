
import { updateStudentProgress } from './sheetService';

interface SyncQueueItem {
  id: string;
  studentId: string;
  juz: number;
  timestamp: number;
}

const QUEUE_KEY = 'hafiz_sync_queue';

export const OfflineSync = {
  // Save progress locally and try to sync
  async saveProgress(studentId: string, juz: number) {
    if (navigator.onLine) {
      return await updateStudentProgress(studentId, juz);
    } else {
      const queue = this.getQueue();
      queue.push({ id: Math.random().toString(36).substr(2, 9), studentId, juz, timestamp: Date.now() });
      localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
      console.warn('Offline: Progress queued for sync.');
      return true; // Optimistic update
    }
  },

  getQueue(): SyncQueueItem[] {
    return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]');
  },

  async processQueue() {
    if (!navigator.onLine) return;
    const queue = this.getQueue();
    if (queue.length === 0) return;

    console.log(`Syncing ${queue.length} items with Google Sheets...`);
    for (const item of queue) {
      await updateStudentProgress(item.studentId, item.juz);
    }
    localStorage.setItem(QUEUE_KEY, '[]');
    console.log('Sync complete.');
  }
};

// Auto-sync when coming back online
window.addEventListener('online', () => OfflineSync.processQueue());
