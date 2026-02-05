import AsyncStorage from "@react-native-async-storage/async-storage";

const PARTICIPATION_KEY = "@user_participation";

export interface ParticipationData {
  eventId: string;
  joinedAt: string;
}

/**
 * Get all events the user is participating in
 */
export async function getParticipatingEvents(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(PARTICIPATION_KEY);
    if (data) {
      const participation: ParticipationData[] = JSON.parse(data);
      return participation.map((p) => p.eventId);
    }
    return [];
  } catch (error) {
    console.error("Error getting participating events:", error);
    return [];
  }
}

/**
 * Get full participation data including timestamps
 */
export async function getParticipationData(): Promise<ParticipationData[]> {
  try {
    const data = await AsyncStorage.getItem(PARTICIPATION_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error("Error getting participation data:", error);
    return [];
  }
}

/**
 * Check if user is participating in a specific event
 */
export async function isParticipating(eventId: string): Promise<boolean> {
  try {
    const events = await getParticipatingEvents();
    return events.includes(eventId);
  } catch (error) {
    console.error("Error checking participation:", error);
    return false;
  }
}

/**
 * Add an event to user's participation list
 */
export async function addParticipation(eventId: string): Promise<void> {
  try {
    const currentData = await getParticipationData();

    // Check if already participating
    if (currentData.some((p) => p.eventId === eventId)) {
      return;
    }

    const newParticipation: ParticipationData = {
      eventId,
      joinedAt: new Date().toISOString(),
    };

    const updatedData = [...currentData, newParticipation];
    await AsyncStorage.setItem(PARTICIPATION_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error("Error adding participation:", error);
    throw error;
  }
}

/**
 * Remove an event from user's participation list
 */
export async function removeParticipation(eventId: string): Promise<void> {
  try {
    const currentData = await getParticipationData();
    const updatedData = currentData.filter((p) => p.eventId !== eventId);
    await AsyncStorage.setItem(PARTICIPATION_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error("Error removing participation:", error);
    throw error;
  }
}

/**
 * Clear all participation data (useful for testing/reset)
 */
export async function clearAllParticipation(): Promise<void> {
  try {
    await AsyncStorage.removeItem(PARTICIPATION_KEY);
  } catch (error) {
    console.error("Error clearing participation:", error);
    throw error;
  }
}
