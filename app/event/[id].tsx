import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { mockEvents } from "@/data/mock-events";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = mockEvents.find((e) => e.id === id);

  if (!event) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Event not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: event.photo }}
        style={styles.eventImage}
        contentFit="cover"
      />

      <ThemedView style={styles.content}>
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            {event.name}
          </ThemedText>
          {event.verified && (
            <ThemedText style={styles.verifiedBadge}>✓ Verified</ThemedText>
          )}
        </ThemedView>

        <ThemedView style={styles.organizerSection}>
          {event.organizer.image && (
            <Image
              source={{ uri: event.organizer.image }}
              style={styles.organizerImage}
              contentFit="cover"
            />
          )}
          <ThemedView>
            <ThemedText style={styles.organizerLabel}>Organized by</ThemedText>
            <ThemedText type="defaultSemiBold">
              {event.organizer.name}
            </ThemedText>
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.statsSection}>
          <ThemedView style={styles.statItem}>
            <ThemedText style={styles.statValue}>
              {event.participantCount.toLocaleString()}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Participants</ThemedText>
          </ThemedView>
          <ThemedView style={styles.statItem}>
            <ThemedText style={styles.statValue}>
              {event.location.city}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Location</ThemedText>
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.descriptionSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            About this event
          </ThemedText>
          <ThemedText style={styles.description}>
            {event.description}
          </ThemedText>
        </ThemedView>

        {/* Placeholder for more details */}
        <ThemedView style={styles.placeholderSection}>
          <ThemedText style={styles.placeholderText}>
            More event details will be added here...
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  eventImage: {
    width: "100%",
    height: 300,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    marginBottom: 8,
  },
  verifiedBadge: {
    backgroundColor: "#4CAF50",
    color: "#fff",
    fontSize: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: "flex-start",
    fontWeight: "600",
  },
  organizerSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e0e0e0",
  },
  organizerImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  organizerLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 2,
  },
  statsSection: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 24,
    paddingVertical: 16,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  descriptionSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.8,
  },
  placeholderSection: {
    padding: 20,
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  placeholderText: {
    opacity: 0.5,
    fontStyle: "italic",
  },
});
