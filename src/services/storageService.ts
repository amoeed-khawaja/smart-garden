import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { ScanHistoryEntry } from '../types';
import { DB_NAME, DB_VERSION, STORE_NAME } from '../utils/constants';

interface SmartGardenDB extends DBSchema {
  scanHistory: {
    key: string;
    value: ScanHistoryEntry;
    indexes: { 'by-timestamp': number };
  };
}

let dbPromise: Promise<IDBPDatabase<SmartGardenDB>> | null = null;

function getDB(): Promise<IDBPDatabase<SmartGardenDB>> {
  if (!dbPromise) {
    dbPromise = openDB<SmartGardenDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, {
            keyPath: 'id',
          });
          store.createIndex('by-timestamp', 'timestamp');
        }
      },
    });
  }
  return dbPromise;
}

export async function saveScan(entry: ScanHistoryEntry): Promise<void> {
  try {
    const db = await getDB();
    await db.put(STORE_NAME, entry);
  } catch (error) {
    console.error('Error saving scan:', error);
    throw error;
  }
}

export async function getAllScans(): Promise<ScanHistoryEntry[]> {
  try {
    const db = await getDB();
    const scans = await db.getAll(STORE_NAME);
    // Sort by timestamp descending (newest first)
    return scans.sort((a, b) => b.timestamp - a.timestamp);
  } catch (error) {
    console.error('Error getting scans:', error);
    return [];
  }
}

export async function getScan(id: string): Promise<ScanHistoryEntry | undefined> {
  try {
    const db = await getDB();
    return await db.get(STORE_NAME, id);
  } catch (error) {
    console.error('Error getting scan:', error);
    return undefined;
  }
}

export async function deleteScan(id: string): Promise<void> {
  try {
    const db = await getDB();
    await db.delete(STORE_NAME, id);
  } catch (error) {
    console.error('Error deleting scan:', error);
    throw error;
  }
}

export async function clearHistory(): Promise<void> {
  try {
    const db = await getDB();
    await db.clear(STORE_NAME);
  } catch (error) {
    console.error('Error clearing history:', error);
    throw error;
  }
}

export async function getScanCount(): Promise<number> {
  try {
    const db = await getDB();
    return await db.count(STORE_NAME);
  } catch (error) {
    console.error('Error getting scan count:', error);
    return 0;
  }
}

