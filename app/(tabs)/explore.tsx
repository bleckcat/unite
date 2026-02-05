import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, View } from "react-native";

import { EventCard } from "@/components/event-card";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { mockEvents } from "@/data/mock-events";
import { Event } from "@/types/event";
import {
  getParticipatingEvents,
  removeParticipation,
} from "@/utils/participation-storage";

export default function MyEventsScreen() {
  const router = useRouter();
  const [participatingEventIds, setParticipatingEventIds] = useState<string[]>(
    [],
  );
  const [myEvents, setMyEvents] = useState<Event[]>([]);

  // Load participating events when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadMyEvents();
    }, []),
  );

  const loadMyEvents = async () => {
    const eventIds = await getParticipatingEvents();
    setParticipatingEventIds(eventIds);

    // Filter mock events to only show participating ones
    const events = mockEvents.filter((event) => eventIds.includes(event.id));
    setMyEvents(events);
  };

  const handleLeaveEvent = (eventId: string) => {
    const event = mockEvents.find((e) => e.id === eventId);
    if (!event) return;

    Alert.alert(
      "Leave Event",
      `Are you sure you want to leave "${event.name}"?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Leave",
          style: "destructive",
          onPress: async () => {
            try {
              await removeParticipation(eventId);
              await loadMyEvents(); // Refresh the list
              Alert.alert("Success", "You have left the event.");
            } catch (error) {
              Alert.alert("Error", "Failed to leave event. Please try again.");
            }
          },
        },
      ],
    );
  };

  const handleEventPress = (eventId: string) => {
    router.push(`/event/${eventId}`);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          My Events
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          {myEvents.length} {myEvents.length === 1 ? "event" : "events"}
        </ThemedText>
      </ThemedView>

      <FlatList
        data={myEvents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Pressable onPress={() => handleEventPress(item.id)}>
              <EventCard
                event={item}
                onParticipate={handleEventPress}
                isParticipating={true}
              />
            </Pressable>
            <Pressable
              style={styles.leaveButton}
              onPress={() => handleLeaveEvent(item.id)}
            >
              <ThemedText style={styles.leaveButtonText}>
                Leave Event
              </ThemedText>
            </Pressable>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <ThemedView style={styles.emptyContainer}>
            <ThemedText style={styles.emptyText}>No events yet</ThemedText>
            <ThemedText style={styles.emptySubtext}>
              Start participating in events to see them here!
            </ThemedText>
          </ThemedView>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  listContent: {
    padding: 16,
  },
  leaveButton: {
    backgroundColor: "#FF3B30",
    marginHorizontal: 16,
    marginTop: -8,
    marginBottom: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  leaveButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: "center",
  },
});
