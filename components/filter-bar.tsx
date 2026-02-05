import {
  BorderRadius,
  BrandColors,
  FontSizes,
  Spacing,
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { EventFilters } from "@/types/event";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

interface FilterBarProps {
  filters: EventFilters;
  onFiltersChange: (filters: EventFilters) => void;
}

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const colorScheme = useColorScheme();
  const [showCustomParticipants, setShowCustomParticipants] = useState(false);
  const [customValue, setCustomValue] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const participantOptions = [
    { label: "All", value: undefined },
    { label: "+100", value: 100 },
    { label: "+500", value: 500 },
    { label: "+1000", value: 1000 },
    { label: "Custom", value: "custom" },
  ];

  const isDark = colorScheme === "dark";

  const handleCustomParticipants = () => {
    const value = parseInt(customValue);
    if (!isNaN(value) && value > 0) {
      onFiltersChange({ ...filters, minParticipants: value });
      setShowCustomParticipants(false);
      setCustomValue("");
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.searchRow}>
        <View
          style={[styles.searchContainer, isDark && styles.searchContainerDark]}
        >
          <ThemedText style={styles.searchIcon}>🔍</ThemedText>
          <TextInput
            style={[styles.searchInput, isDark && styles.searchInputDark]}
            placeholder="Search events..."
            placeholderTextColor={isDark ? "#888" : "#666"}
            value={filters.searchQuery}
            onChangeText={(text) =>
              onFiltersChange({ ...filters, searchQuery: text })
            }
          />
        </View>
        <Pressable
          style={[styles.toggleButton, isDark && styles.toggleButtonDark]}
          onPress={() => setIsExpanded(!isExpanded)}
        >
          <ThemedText style={styles.toggleIcon}>
            {isExpanded ? "▲" : "▼"}
          </ThemedText>
        </Pressable>
      </View>

      {/* Collapsible Filters Section */}
      {isExpanded && (
        <View style={styles.filtersSection}>
          {/* Sort By */}
          <View style={styles.filterGroup}>
            <ThemedText style={styles.filterLabel}>Sort by:</ThemedText>
            <View style={styles.filterButtons}>
              <Pressable
                style={[
                  styles.filterButton,
                  filters.sortBy === "latest" && styles.filterButtonActive,
                ]}
                onPress={() =>
                  onFiltersChange({ ...filters, sortBy: "latest" })
                }
              >
                <ThemedText
                  style={[
                    styles.filterButtonText,
                    filters.sortBy === "latest" &&
                      styles.filterButtonTextActive,
                  ]}
                >
                  Latest
                </ThemedText>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  filters.sortBy === "oldest" && styles.filterButtonActive,
                ]}
                onPress={() =>
                  onFiltersChange({ ...filters, sortBy: "oldest" })
                }
              >
                <ThemedText
                  style={[
                    styles.filterButtonText,
                    filters.sortBy === "oldest" &&
                      styles.filterButtonTextActive,
                  ]}
                >
                  Oldest
                </ThemedText>
              </Pressable>
            </View>
          </View>

          {/* Participant Count */}
          <View style={styles.filterGroup}>
            <ThemedText style={styles.filterLabel}>Participants:</ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.filterButtons}>
                {participantOptions.map((option) => (
                  <Pressable
                    key={option.label}
                    style={[
                      styles.filterButton,
                      option.value === "custom"
                        ? showCustomParticipants && styles.filterButtonActive
                        : filters.minParticipants === option.value &&
                          styles.filterButtonActive,
                    ]}
                    onPress={() => {
                      if (option.value === "custom") {
                        setShowCustomParticipants(true);
                      } else {
                        onFiltersChange({
                          ...filters,
                          minParticipants: option.value as number | undefined,
                        });
                        setShowCustomParticipants(false);
                      }
                    }}
                  >
                    <ThemedText
                      style={[
                        styles.filterButtonText,
                        option.value === "custom"
                          ? showCustomParticipants &&
                            styles.filterButtonTextActive
                          : filters.minParticipants === option.value &&
                            styles.filterButtonTextActive,
                      ]}
                    >
                      {option.label}
                    </ThemedText>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Custom Participant Input */}
          {showCustomParticipants && (
            <View style={styles.customInputContainer}>
              <TextInput
                style={[styles.customInput, isDark && styles.customInputDark]}
                placeholder="Enter minimum participants"
                placeholderTextColor={isDark ? "#888" : "#666"}
                keyboardType="number-pad"
                value={customValue}
                onChangeText={setCustomValue}
              />
              <Pressable
                style={styles.customApplyButton}
                onPress={handleCustomParticipants}
              >
                <ThemedText style={styles.customApplyButtonText}>
                  Apply
                </ThemedText>
              </Pressable>
            </View>
          )}

          {/* Verified Only Toggle */}
          <View style={styles.filterGroup}>
            <Pressable
              style={styles.toggleRow}
              onPress={() =>
                onFiltersChange({
                  ...filters,
                  verifiedOnly: !filters.verifiedOnly,
                })
              }
            >
              <View
                style={[
                  styles.checkbox,
                  filters.verifiedOnly && styles.checkboxActive,
                ]}
              >
                {filters.verifiedOnly && (
                  <ThemedText style={styles.checkmark}>✓</ThemedText>
                )}
              </View>
              <ThemedText style={styles.toggleLabel}>
                Verified events only
              </ThemedText>
            </Pressable>
          </View>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
  },
  searchContainerDark: {
    backgroundColor: "#2c2c2c",
  },
  searchIcon: {
    fontSize: FontSizes.lg,
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: FontSizes.md,
    color: "#000",
  },
  searchInputDark: {
    color: "#fff",
  },
  toggleButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: BorderRadius.md,
  },
  toggleButtonDark: {
    backgroundColor: "#2c2c2c",
  },
  toggleIcon: {
    fontSize: FontSizes.md,
  },
  filtersSection: {
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  filterGroup: {
    gap: Spacing.sm,
  },
  filterLabel: {
    fontSize: FontSizes.base,
    fontWeight: "600",
  },
  filterButtons: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  filterButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    backgroundColor: "rgba(128, 128, 128, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(128, 128, 128, 0.3)",
  },
  filterButtonActive: {
    backgroundColor: BrandColors.primary,
    borderColor: BrandColors.primary,
  },
  filterButtonText: {
    fontSize: FontSizes.base,
  },
  filterButtonTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  customInputContainer: {
    flexDirection: "row",
    gap: Spacing.sm,
    alignItems: "center",
  },
  customInput: {
    flex: 1,
    height: 40,
    backgroundColor: "#f5f5f5",
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    fontSize: FontSizes.base,
    color: "#000",
  },
  customInputDark: {
    backgroundColor: "#2c2c2c",
    color: "#fff",
  },
  customApplyButton: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  customApplyButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: FontSizes.base,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: Spacing.sm,
    borderWidth: 2,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxActive: {
    backgroundColor: BrandColors.primary,
    borderColor: BrandColors.primary,
  },
  checkmark: {
    color: "#fff",
    fontSize: FontSizes.base,
    fontWeight: "bold",
  },
  toggleLabel: {
    fontSize: FontSizes.base,
  },
});
