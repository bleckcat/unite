import {
  BorderRadius,
  BrandColors,
  CommonStyles,
  FontSizes,
  Spacing,
} from "@/constants/theme";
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
    router.push(`/event/${event.id}` as any);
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
    ...CommonStyles.card,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
  },
  eventImage: {
    width: "100%",
    height: 200,
  },
  contentContainer: {
    padding: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  organizerImage: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.circle,
    marginRight: Spacing.md,
  },
  headerText: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  eventName: {
    fontSize: FontSizes.lg,
  },
  verifiedBadge: {
    backgroundColor: BrandColors.verified,
    color: "#fff",
    fontSize: FontSizes.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.md,
  },
  organizerName: {
    fontSize: FontSizes.sm,
    opacity: 0.7,
    marginTop: 2,
  },
  description: {
    fontSize: FontSizes.base,
    lineHeight: 20,
    marginBottom: Spacing.md,
    opacity: 0.8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  participants: {
    fontSize: FontSizes.sm,
    opacity: 0.7,
  },
  participateButton: {
    ...CommonStyles.button,
    backgroundColor: BrandColors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  participatingButton: {
    backgroundColor: BrandColors.secondary,
  },
  participateButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: FontSizes.base,
  },
});
