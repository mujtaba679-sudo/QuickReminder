import { Pressable, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from "react-native-reanimated";
import { useTheme } from "@/hooks/useTheme";
import { ThemedText } from "@/components/ThemedText";
import { TaskCheckbox } from "@/components/TaskCheckbox";
import { PriorityBadge } from "@/components/PriorityBadge";
import { Task } from "@/contexts/TaskContext";
import { Spacing, BorderRadius } from "@/constants/theme";

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onToggleComplete: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function TaskCard({ task, onPress, onToggleComplete }: TaskCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        animatedStyle,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.border,
          opacity: task.completed ? 0.5 : 1,
        },
      ]}
    >
      <TaskCheckbox checked={task.completed} onToggle={onToggleComplete} />
      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText
            type="body"
            style={[
              styles.title,
              task.completed && styles.completedText,
            ]}
            numberOfLines={2}
          >
            {task.title}
          </ThemedText>
          <PriorityBadge priority={task.priority} />
        </View>
        <View style={styles.meta}>
          <Feather name="clock" size={12} color={theme.textSecondary} />
          <ThemedText type="small" style={[styles.time, { color: theme.textSecondary }]}>
            {formatTime(task.dueTime)}
          </ThemedText>
          {task.reminderEnabled ? (
            <Feather name="bell" size={12} color={theme.textSecondary} style={styles.bellIcon} />
          ) : null}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: "flex-start",
    gap: Spacing.md,
  },
  content: {
    flex: 1,
    gap: Spacing.xs,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  title: {
    flex: 1,
  },
  completedText: {
    textDecorationLine: "line-through",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  time: {
    fontSize: 12,
  },
  bellIcon: {
    marginLeft: Spacing.xs,
  },
});
