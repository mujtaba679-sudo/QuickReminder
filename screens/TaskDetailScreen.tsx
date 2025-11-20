import { useLayoutEffect } from "react";
import { StyleSheet, View, Pressable, Alert } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp, NativeStackScreenProps } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { CardContainer } from "@/components/CardContainer";
import { Button } from "@/components/Button";
import { PriorityBadge } from "@/components/PriorityBadge";
import { useTasks } from "@/contexts/TaskContext";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, Colors } from "@/constants/theme";
import type { RootStackParamList } from "@/navigation/RootNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "TaskDetail">;

export default function TaskDetailScreen({ route }: Props) {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { getTaskById, deleteTask, toggleTaskCompletion } = useTasks();
  
  const { taskId } = route.params;
  const task = getTaskById(taskId);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          onPress={() => {
            navigation.goBack();
            navigation.navigate("TaskForm", { taskId });
          }}
          style={styles.headerButton}
        >
          <Feather name="edit-2" size={20} color={theme.primary} />
        </Pressable>
      ),
    });
  }, [navigation, taskId]);

  if (!task) {
    return (
      <View style={styles.errorContainer}>
        <ThemedText type="h3">Task not found</ThemedText>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteTask(taskId);
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleToggleComplete = () => {
    toggleTaskCompletion(taskId);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getPriorityLabel = () => {
    switch (task.priority) {
      case "high":
        return "High Priority";
      case "medium":
        return "Medium Priority";
      case "low":
        return "Low Priority";
      default:
        return "No Priority";
    }
  };

  return (
    <ScreenScrollView>
      <View style={styles.header}>
        <ThemedText type="h2" style={styles.title}>
          {task.title}
        </ThemedText>
        <View style={styles.badges}>
          {task.completed ? (
            <View style={[styles.badge, { backgroundColor: Colors.light.success }]}>
              <ThemedText type="small" style={styles.badgeText}>
                Completed
              </ThemedText>
            </View>
          ) : null}
          {task.priority !== "none" ? (
            <View style={styles.priorityRow}>
              <PriorityBadge priority={task.priority} />
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {getPriorityLabel()}
              </ThemedText>
            </View>
          ) : null}
        </View>
      </View>

      <CardContainer style={styles.section}>
        <View style={styles.infoRow}>
          <Feather name="calendar" size={20} color={theme.text} />
          <View>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Due Date
            </ThemedText>
            <ThemedText type="body">{formatDate(task.dueDate)}</ThemedText>
          </View>
        </View>
      </CardContainer>

      <CardContainer style={styles.section}>
        <View style={styles.infoRow}>
          <Feather name="clock" size={20} color={theme.text} />
          <View>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Due Time
            </ThemedText>
            <ThemedText type="body">{formatTime(task.dueTime)}</ThemedText>
          </View>
        </View>
      </CardContainer>

      {task.description ? (
        <CardContainer style={styles.section}>
          <View style={styles.descriptionContainer}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Description
            </ThemedText>
            <ThemedText type="body" style={styles.description}>
              {task.description}
            </ThemedText>
          </View>
        </CardContainer>
      ) : null}

      {task.reminderEnabled ? (
        <CardContainer style={styles.section}>
          <View style={styles.infoRow}>
            <Feather name="bell" size={20} color={theme.text} />
            <ThemedText type="body">Reminder enabled</ThemedText>
          </View>
        </CardContainer>
      ) : null}

      <View style={styles.actions}>
        <Button
          onPress={handleToggleComplete}
          style={{
            backgroundColor: task.completed ? theme.backgroundSecondary : Colors.light.success,
          }}
        >
          {task.completed ? "Mark Incomplete" : "Mark Complete"}
        </Button>
        <Button
          onPress={handleDelete}
          style={{
            backgroundColor: Colors.light.error,
          }}
        >
          Delete Task
        </Button>
      </View>

      <View style={styles.metadata}>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Created {new Date(task.createdAt).toLocaleDateString()}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Last updated {new Date(task.updatedAt).toLocaleDateString()}
        </ThemedText>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  title: {
    lineHeight: 32,
  },
  badges: {
    flexDirection: "row",
    gap: Spacing.sm,
    flexWrap: "wrap",
  },
  badge: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: 12,
  },
  badgeText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  priorityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  section: {
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  descriptionContainer: {
    gap: Spacing.sm,
  },
  description: {
    lineHeight: 24,
  },
  actions: {
    gap: Spacing.md,
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  metadata: {
    gap: Spacing.xs,
    alignItems: "center",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headerButton: {
    padding: Spacing.sm,
  },
});
