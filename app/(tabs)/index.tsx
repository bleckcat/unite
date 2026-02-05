import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Alert, FlatList, StyleSheet } from "react-native";

import { EventCard } from "@/components/event-card";
import { FilterBar } from "@/components/filter-bar";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { FontSizes, Spacing } from "@/constants/theme";
import { mockEvents } from "@/data/mock-events";
import { EventFilters } from "@/types/event";
import {
  addParticipation,
  getParticipatingEvents,
  isParticipating,
} from "@/utils/participation-storage";

export default function HomeScreen() {
  const router = useRouter();
  const [filters, setFilters] = useState<EventFilters>({
    searchQuery: "",
    sortBy: "latest",
    minParticipants: undefined,
    verifiedOnly: false,
  });
  const [participatingEventIds, setParticipatingEventIds] = useState<string[]>(
    [],
  );

  // Load participating events when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadParticipatingEvents();
    }, []),
  );

  const loadParticipatingEvents = async () => {
    const eventIds = await getParticipatingEvents();
    setParticipatingEventIds(eventIds);
  };

  // Filter and sort events based on the current filters
  const filteredEvents = useMemo(() => {
    let result = [...mockEvents];

    // Apply search filter
    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (event) =>
          event.name.toLowerCase().includes(query) ||
          event.description.toLowerCase().includes(query) ||
          event.organizer.name.toLowerCase().includes(query),
      );
    }

    // Apply participant count filter
    if (filters.minParticipants !== undefined) {
      result = result.filter(
        (event) => event.participantCount >= filters.minParticipants!,
      );
    }

    // Apply verified filter
    if (filters.verifiedOnly) {
      result = result.filter((event) => event.verified);
    }

    // Apply sorting
    result.sort((a, b) => {
      const aTime = a.createdAt.getTime();
      const bTime = b.createdAt.getTime();
      return filters.sortBy === "latest" ? bTime - aTime : aTime - bTime;
    });

    return result;
  }, [filters]);

  const handleParticipate = async (eventId: string) => {
    const event = mockEvents.find((e) => e.id === eventId);
    if (!event) return;

    const participating = await isParticipating(eventId);

    if (participating) {
      // Already participating, navigate to event page
      router.push(`/event/${eventId}` as any);
    } else {
      // Show confirmation dialog
      Alert.alert(
        "Participate in Event",
        `Do you want to participate in "${event.name}"?\n\nBy accepting, you agree to the terms and conditions of this event.`,
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Accept & Join",
            onPress: async () => {
              try {
                await addParticipation(eventId);
                await loadParticipatingEvents(); // Refresh the list
                // Navigate to event page
                router.push(`/event/${eventId}` as any);
              } catch (error) {
                Alert.alert("Error", "Failed to join event. Please try again.");
              }
            },
          },
        ],
      );
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          Discover Events
        </ThemedText>
      </ThemedView>

      <FilterBar filters={filters} onFiltersChange={setFilters} />

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onParticipate={handleParticipate}
            isParticipating={participatingEventIds.includes(item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <ThemedView style={styles.emptyContainer}>
            <ThemedText style={styles.emptyText}>
              No events found matching your filters.
            </ThemedText>
            <ThemedText style={styles.emptySubtext}>
              Try adjusting your search criteria.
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
    paddingHorizontal: Spacing.lg,
    paddingTop: 60,
    paddingBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: FontSizes.huge,
  },
  listContent: {
    padding: Spacing.lg,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: FontSizes.lg,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  emptySubtext: {
    fontSize: FontSizes.base,
    opacity: 0.7,
  },
});
