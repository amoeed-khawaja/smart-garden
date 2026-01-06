import type { Reminder } from '../types';

const REMINDERS_STORAGE_KEY = 'smartGarden_reminders';
const NOTIFICATION_PERMISSION_KEY = 'smartGarden_notificationPermission';

export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission === 'denied') {
    return false;
  }

  const permission = await Notification.requestPermission();
  localStorage.setItem(NOTIFICATION_PERMISSION_KEY, permission);
  return permission === 'granted';
}

export function getNotificationPermission(): NotificationPermission {
  if (!('Notification' in window)) {
    return 'denied';
  }
  return Notification.permission;
}

export function scheduleReminder(reminder: Reminder): void {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    console.warn('Notifications not available or not permitted');
    return;
  }

  const now = Date.now();
  const timeUntilReminder = reminder.time - now;

  if (timeUntilReminder <= 0) {
    // Reminder is in the past, show immediately
    showNotification(reminder);
    return;
  }

  // Schedule notification
  setTimeout(() => {
    if (reminder.active) {
      showNotification(reminder);
    }
  }, timeUntilReminder);
}

function showNotification(reminder: Reminder): void {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return;
  }

  const icon = reminder.type === 'watering' ? '💧' : '🌱';
  const title = `${icon} ${reminder.title}`;
  const body = `Time for ${reminder.type === 'watering' ? 'watering' : 'treatment'}!`;

  new Notification(title, {
    body,
    icon: '/vite.svg', // You can replace with a custom icon
    badge: '/vite.svg',
    tag: reminder.id,
    requireInteraction: false,
  });
}

export function loadReminders(): Reminder[] {
  try {
    const stored = localStorage.getItem(REMINDERS_STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error loading reminders:', error);
    return [];
  }
}

export function saveReminders(reminders: Reminder[]): void {
  try {
    localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(reminders));
  } catch (error) {
    console.error('Error saving reminders:', error);
  }
}

export function scheduleAllReminders(reminders: Reminder[]): void {
  reminders.forEach((reminder) => {
    if (reminder.active) {
      scheduleReminder(reminder);
    }
  });
}

export function cancelReminder(reminderId: string): void {
  // Note: We can't directly cancel a setTimeout, but we mark it as inactive
  // The actual timeout will check the active status
  const reminders = loadReminders();
  const updated = reminders.map((r) =>
    r.id === reminderId ? { ...r, active: false } : r
  );
  saveReminders(updated);
}

