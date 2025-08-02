export interface JournalEntry {
  id: number;
  date: string;
  duration: string;
  title: string;
  emotion: string;
  tone?: string;
  isLocked: boolean;
  isPinned?: boolean;
  emoji?: string;
  audioBlob?: string; // Base64 encoded audio data
  transcript?: string;
}

export interface UserData {
  selectedTheme: string;
  healingStreak: number;
  journalEntries: JournalEntry[];
  moodData: number[][];
  lastActive: string;
  onboardingCompleted: boolean;
  preferences: {
    voiceRate: number;
    voicePitch: number;
    notificationsEnabled: boolean;
  };
}

const STORAGE_KEY = 'heal_and_rise_data';

export const getDefaultUserData = (): UserData => ({
  selectedTheme: '',
  healingStreak: 1,
  journalEntries: [],
  moodData: [
    [3, 4, 5, 4, 6, 5, 4], // This week
    [2, 3, 4, 5, 4, 3, 4], // Last week
    [4, 5, 6, 5, 4, 5, 6]  // 2 weeks ago
  ],
  lastActive: new Date().toISOString(),
  onboardingCompleted: false,
  preferences: {
    voiceRate: 30,
    voicePitch: -12,
    notificationsEnabled: true
  }
});

export const loadUserData = (): UserData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      // Ensure all required fields exist (backward compatibility)
      return { ...getDefaultUserData(), ...data };
    }
  } catch (error) {
    console.error('Error loading user data:', error);
  }
  return getDefaultUserData();
};

export const saveUserData = (data: UserData): void => {
  try {
    data.lastActive = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving user data:', error);
  }
};

export const updateHealingStreak = (userData: UserData): UserData => {
  const today = new Date().toDateString();
  const lastActive = new Date(userData.lastActive).toDateString();
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
  
  if (lastActive === today) {
    // Same day, no change
    return userData;
  } else if (lastActive === yesterday) {
    // Consecutive day, increment streak
    return {
      ...userData,
      healingStreak: userData.healingStreak + 1
    };
  } else {
    // Streak broken, reset to 1
    return {
      ...userData,
      healingStreak: 1
    };
  }
};

export const addJournalEntry = (userData: UserData, entry: Omit<JournalEntry, 'id'>): UserData => {
  const newEntry: JournalEntry = {
    ...entry,
    id: Date.now()
  };
  
  return {
    ...userData,
    journalEntries: [newEntry, ...userData.journalEntries]
  };
};

export const updateMoodData = (userData: UserData, dayIndex: number, moodValue: number): UserData => {
  const newMoodData = [...userData.moodData];
  newMoodData[0] = [...newMoodData[0]];
  newMoodData[0][dayIndex] = moodValue;
  
  return {
    ...userData,
    moodData: newMoodData
  };
};

export const exportUserData = (): string => {
  const userData = loadUserData();
  return JSON.stringify(userData, null, 2);
};

export const importUserData = (jsonData: string): boolean => {
  try {
    const data = JSON.parse(jsonData);
    const userData = { ...getDefaultUserData(), ...data };
    saveUserData(userData);
    return true;
  } catch (error) {
    console.error('Error importing user data:', error);
    return false;
  }
};

export const clearUserData = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
