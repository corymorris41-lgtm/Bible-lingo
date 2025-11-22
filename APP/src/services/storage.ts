import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = '@bibleduo:';

export async function save(key: string, value: any) {
  await AsyncStorage.setItem(PREFIX + key, JSON.stringify(value));
}

export async function load(key: string, fallback: any = null) {
  const raw = await AsyncStorage.getItem(PREFIX + key);
  if (!raw) return fallback;
  try { return JSON.parse(raw); } catch { return fallback; }
}

export async function remove(key: string) {
  await AsyncStorage.removeItem(PREFIX + key);
}
