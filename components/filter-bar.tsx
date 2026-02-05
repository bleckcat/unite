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
          style={styles.toggleButton}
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  searchContainerDark: {
    backgroundColor: "#2c2c2c",
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 16,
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
    backgroundColor: "#007AFF",
    borderRadius: 10,
  },
  toggleIcon: {
    fontSize: 16,
  },
  filtersSection: {
    gap: 12,
    marginTop: 16,
  },
  filterGroup: {
    gap: 8,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  filterButtons: {
    flexDirection: "row",
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  filterButtonActive: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
  filterButtonText: {
    fontSize: 14,
    color: "#333",
  },
  filterButtonTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  customInputContainer: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  customInput: {
    flex: 1,
    height: 40,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#000",
  },
  customInputDark: {
    backgroundColor: "#2c2c2c",
    color: "#fff",
  },
  customApplyButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  customApplyButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxActive: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
  checkmark: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  toggleLabel: {
    fontSize: 14,
  },
});
