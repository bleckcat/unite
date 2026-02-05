import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import {
  BorderRadius,
  BrandColors,
  FontSizes,
  Spacing,
} from "@/constants/theme";
import { mockEvents } from "@/data/mock-events";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = mockEvents.find((e) => e.id === id);

  if (!event) {
    return (
      <>
        <Stack.Screen
          options={{
            title: "Event Not Found",
            headerBackTitle: "Go Back",
          }}
        />
        <ThemedView style={styles.container}>
          <ThemedText type="title">Event not found</ThemedText>
        </ThemedView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: event.name,
          headerBackTitle: "Go Back",
        }}
      />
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
              <ThemedText style={styles.organizerLabel}>
                Organized by
              </ThemedText>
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
    </>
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
    padding: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSizes.xxxl,
    marginBottom: Spacing.sm,
  },
  verifiedBadge: {
    backgroundColor: BrandColors.verified,
    color: "#fff",
    fontSize: FontSizes.base,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    alignSelf: "flex-start",
    fontWeight: "600",
  },
  organizerSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginBottom: Spacing.xxl,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e0e0e0",
  },
  organizerImage: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.circle,
  },
  organizerLabel: {
    fontSize: FontSizes.sm,
    opacity: 0.7,
    marginBottom: 2,
  },
  statsSection: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: Spacing.xxl,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: "rgba(128, 128, 128, 0.2)",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: FontSizes.xxl,
    fontWeight: "bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: FontSizes.sm,
    opacity: 0.7,
  },
  descriptionSection: {
    marginBottom: Spacing.xxl,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: FontSizes.md,
    lineHeight: 24,
    opacity: 0.8,
  },
  placeholderSection: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: "rgba(128, 128, 128, 0.2)",
    alignItems: "center",
    marginTop: Spacing.xl,
  },
  placeholderText: {
    opacity: 0.5,
    fontStyle: "italic",
  },
});
