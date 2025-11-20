import { useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { TaskCard } from "@/components/TaskCard";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { useTasks } from "@/contexts/TaskContext";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import type { RootStackParamList } from "@/navigation/RootNavigator";

type FilterType = "all" | "active" | "completed";

export default function TodayScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { tasks, toggleTaskCompletion } = useTasks();
  const [filter, setFilter] = useState<FilterType>("all");

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const todayTasks = tasks.filter((task) => {
    const taskDate = new Date(task.dueDate);
    taskDate.setHours(0, 0, 0, 0);
    return taskDate.getTime() === today.getTime();
  });

  const filteredTasks = todayTasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const cycleFilter = () => {
    if (filter === "all") setFilter("active");
    else if (filter === "active") setFilter("completed");
    else setFilter("all");
  };

  const getFilterIcon = () => {
    if (filter === "completed") return "check-circle";
    if (filter === "active") return "circle";
    return "filter";
  };

  return (
    <>
      <ScreenScrollView>
        <View style={styles.header}>
          <Pressable onPress={cycleFilter} style={styles.filterButton}>
            <Feather name={getFilterIcon()} size={22} color={theme.primary} />
          </Pressable>
        </View>
        {filteredTasks.length === 0 ? (
          <View style={styles.emptyState}>
            <Feather name="calendar" size={48} color={theme.textSecondary} />
            <ThemedText type="h3" style={[styles.emptyTitle, { color: theme.text }]}>
              {filter === "all" && "No tasks for today"}
              {filter === "active" && "No active tasks"}
              {filter === "completed" && "No completed tasks"}
            </ThemedText>
            <ThemedText type="small" style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
              {filter === "all" && "Tap the + button to add your first task"}
              {filter === "active" && "All tasks are completed"}
              {filter === "completed" && "Complete tasks to see them here"}
            </ThemedText>
          </View>
        ) : (
          <View style={styles.taskList}>
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onPress={() => navigation.navigate("TaskDetail", { taskId: task.id })}
                onToggleComplete={() => toggleTaskCompletion(task.id)}
              />
            ))}
          </View>
        )}
      </ScreenScrollView>
      <FloatingActionButton onPress={() => navigation.navigate("TaskForm")} />
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: Spacing.md,
  },
  filterButton: {
    padding: Spacing.sm,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
    gap: Spacing.md,
  },
  emptyTitle: {
    textAlign: "center",
  },
  emptySubtitle: {
    textAlign: "center",
    maxWidth: 280,
  },
  taskList: {
    gap: Spacing.md,
  },
});
