import { View, StyleSheet } from "react-native";
import { Priority } from "@/contexts/TaskContext";
import { Colors } from "@/constants/theme";

interface PriorityBadgeProps {
  priority: Priority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  if (priority === "none") return null;

  const getBadgeColor = () => {
    switch (priority) {
      case "high":
        return Colors.light.error;
      case "medium":
        return Colors.light.warning;
      case "low":
        return Colors.light.border;
      default:
        return "transparent";
    }
  };

  return (
    <View
      style={[styles.badge, { backgroundColor: getBadgeColor() }]}
    />
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
