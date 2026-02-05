import { Event } from "@/types/event";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

interface EventCardProps {
  event: Event;
  onParticipate: (eventId: string) => void;
  isParticipating?: boolean;
}

export function EventCard({
  event,
  onParticipate,
  isParticipating = false,
}: EventCardProps) {
  const router = useRouter();

  const handleCardPress = () => {
    router.push(`/event/${event.id}`);
  };

  return (
    <Pressable onPress={handleCardPress}>
      <ThemedView style={styles.card}>
        {/* Event Photo */}
        <Image
          source={{ uri: event.photo }}
          style={styles.eventImage}
          contentFit="cover"
        />

        {/* Content Container */}
        <View style={styles.contentContainer}>
          {/* Header with organizer */}
          <View style={styles.header}>
            {event.organizer.image && (
              <Image
                source={{ uri: event.organizer.image }}
                style={styles.organizerImage}
                contentFit="cover"
              />
            )}
            <View style={styles.headerText}>
              <View style={styles.titleRow}>
                <ThemedText type="defaultSemiBold" style={styles.eventName}>
                  {event.name}
                </ThemedText>
                {event.verified && (
                  <ThemedText style={styles.verifiedBadge}>✓</ThemedText>
                )}
              </View>
              <ThemedText style={styles.organizerName}>
                by {event.organizer.name}
              </ThemedText>
            </View>
          </View>

          {/* Description */}
          <ThemedText style={styles.description} numberOfLines={2}>
            {event.description}
          </ThemedText>

          {/* Footer with stats and button */}
          <View style={styles.footer}>
            <ThemedText style={styles.participants}>
              {event.participantCount.toLocaleString()} participants
            </ThemedText>
            <Pressable
              style={[
                styles.participateButton,
                isParticipating && styles.participatingButton,
              ]}
              onPress={(e) => {
                e.stopPropagation();
                onParticipate(event.id);
              }}
            >
              <ThemedText style={styles.participateButtonText}>
                {isParticipating ? "Participating" : "Participate"}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventImage: {
    width: "100%",
    height: 200,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  organizerImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  eventName: {
    fontSize: 18,
  },
  verifiedBadge: {
    backgroundColor: "#4CAF50",
    color: "#fff",
    fontSize: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  organizerName: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
    opacity: 0.8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  participants: {
    fontSize: 12,
    opacity: 0.7,
  },
  participateButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  participatingButton: {
    backgroundColor: "#4CAF50",
  },
  participateButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});
