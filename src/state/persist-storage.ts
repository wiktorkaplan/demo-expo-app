import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { createJSONStorage, type StateStorage } from 'zustand/middleware';

const serverStorage: StateStorage = {
  getItem: () => Promise.resolve(null),
  setItem: () => Promise.resolve(),
  removeItem: () => Promise.resolve(),
};

export function createPersistStorage() {
  // Expo's web server render evaluates the stores in Node, where AsyncStorage touches window.
  const storage =
    Platform.OS === 'web' && typeof window === 'undefined'
      ? serverStorage
      : AsyncStorage;

  return createJSONStorage(() => storage);
}
