import { create } from 'zustand';
import type { Disease, ScanHistoryEntry, Reminder, ChatMessage } from '../types';
import {
  getAllScans,
  saveScan as saveScanToDB,
  deleteScan as deleteScanFromDB,
  clearHistory as clearHistoryFromDB,
} from '../services/storageService';
import {
  loadReminders,
  saveReminders,
  scheduleAllReminders,
} from '../services/notificationService';

interface AppState {
  // Scan state
  currentImage: string | null;
  currentDiagnosis: Disease | null;
  isAnalyzing: boolean;
  
  // History state
  scanHistory: ScanHistoryEntry[];
  isLoadingHistory: boolean;
  
  // Chatbot state
  chatMessages: ChatMessage[];
  
  // Reminders state
  reminders: Reminder[];
  notificationPermission: NotificationPermission;
  
  // UI state
  isOnline: boolean;
  
  // Actions
  setCurrentImage: (image: string | null) => void;
  setCurrentDiagnosis: (diagnosis: Disease | null) => void;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  
  loadHistory: () => Promise<void>;
  addToHistory: (entry: ScanHistoryEntry) => Promise<void>;
  removeFromHistory: (id: string) => Promise<void>;
  clearHistory: () => Promise<void>;
  
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;
  
  loadReminders: () => void;
  addReminder: (reminder: Reminder) => void;
  removeReminder: (id: string) => void;
  updateReminder: (id: string, updates: Partial<Reminder>) => void;
  setNotificationPermission: (permission: NotificationPermission) => void;
  
  setIsOnline: (isOnline: boolean) => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  currentImage: null,
  currentDiagnosis: null,
  isAnalyzing: false,
  scanHistory: [],
  isLoadingHistory: false,
  chatMessages: [],
  reminders: [],
  notificationPermission: 'default',
  isOnline: typeof window !== 'undefined' ? navigator.onLine : true,
  
  // Scan actions
  setCurrentImage: (image) => set({ currentImage: image }),
  setCurrentDiagnosis: (diagnosis) => set({ currentDiagnosis: diagnosis }),
  setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
  
  // History actions
  loadHistory: async () => {
    set({ isLoadingHistory: true });
    try {
      const history = await getAllScans();
      set({ scanHistory: history, isLoadingHistory: false });
    } catch (error) {
      console.error('Error loading history:', error);
      set({ isLoadingHistory: false });
    }
  },
  
  addToHistory: async (entry) => {
    try {
      await saveScanToDB(entry);
      const history = await getAllScans();
      set({ scanHistory: history });
    } catch (error) {
      console.error('Error adding to history:', error);
      throw error;
    }
  },
  
  removeFromHistory: async (id) => {
    try {
      await deleteScanFromDB(id);
      const history = await getAllScans();
      set({ scanHistory: history });
    } catch (error) {
      console.error('Error removing from history:', error);
      throw error;
    }
  },
  
  clearHistory: async () => {
    try {
      await clearHistoryFromDB();
      set({ scanHistory: [] });
    } catch (error) {
      console.error('Error clearing history:', error);
      throw error;
    }
  },
  
  // Chat actions
  addChatMessage: (message) => {
    set((state) => ({
      chatMessages: [...state.chatMessages, message],
    }));
  },
  
  clearChat: () => set({ chatMessages: [] }),
  
  // Reminder actions
  loadReminders: () => {
    const reminders = loadReminders();
    saveReminders(reminders);
    scheduleAllReminders(reminders);
    set({ reminders });
  },
  
  addReminder: (reminder) => {
    const reminders = [...get().reminders, reminder];
    saveReminders(reminders);
    scheduleAllReminders([reminder]);
    set({ reminders });
  },
  
  removeReminder: (id) => {
    const reminders = get().reminders.filter((r) => r.id !== id);
    saveReminders(reminders);
    set({ reminders });
  },
  
  updateReminder: (id, updates) => {
    const reminders = get().reminders.map((r) =>
      r.id === id ? { ...r, ...updates } : r
    );
    saveReminders(reminders);
    scheduleAllReminders(reminders.filter((r) => r.active));
    set({ reminders });
  },
  
  setNotificationPermission: (permission) => {
    set({ notificationPermission: permission });
  },
  
  setIsOnline: (isOnline) => set({ isOnline }),
}));

// Initialize reminders on store creation
if (typeof window !== 'undefined') {
  useStore.getState().loadReminders();
  
  // Set initial notification permission
  if ('Notification' in window) {
    useStore.getState().setNotificationPermission(Notification.permission);
  }
  
  // Listen for online/offline events
  window.addEventListener('online', () => {
    useStore.getState().setIsOnline(true);
  });
  
  window.addEventListener('offline', () => {
    useStore.getState().setIsOnline(false);
  });
}

