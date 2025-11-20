import { StyleSheet, View, SectionList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { TaskCard } from "@/components/TaskCard";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { useTasks } from "@/contexts/TaskContext";
import { useTheme } from "@/hooks/useTheme";
import { useScreenInsets } from "@/hooks/useScreenInsets";
import { Spacing } from "@/constants/theme";
import type { RootStackParamList } from "@/navigation/RootNavigator";

interface TaskSection {
  title: string;
  data: any[];
}

export default function UpcomingScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { tasks, toggleTaskCompletion } = useTasks();
  const insets = useScreenInsets();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingTasks = tasks.filter((task) => {
    const taskDate = new Date(task.dueDate);
    taskDate.setHours(0, 0, 0, 0);
    return taskDate.getTime() > today.getTime() && !task.completed;
  });

  const sortedTasks = [...upcomingTasks].sort(
    (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  );

  const groupTasksByDate = () => {
    const sections: TaskSection[] = [];
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const weekFromNow = new Date(today);
    weekFromNow.setDate(weekFromNow.getDate() + 7);

    const tomorrowTasks = sortedTasks.filter((task) => {
      const taskDate = new Date(task.dueDate);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() === tomorrow.getTime();
    });

    const thisWeekTasks = sortedTasks.filter((task) => {
      const taskDate = new Date(task.dueDate);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() > tomorrow.getTime() && taskDate.getTime() <= weekFromNow.getTime();
    });

    const laterTasks = sortedTasks.filter((task) => {
      const taskDate = new Date(task.dueDate);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() > weekFromNow.getTime();
    });

    if (tomorrowTasks.length > 0) {
      sections.push({ title: "Tomorrow", data: tomorrowTasks });
    }
    if (thisWeekTasks.length > 0) {
      sections.push({ title: "This Week", data: thisWeekTasks });
    }
    if (laterTasks.length > 0) {
      sections.push({ title: "Later", data: laterTasks });
    }

    return sections;
  };

  const sections = groupTasksByDate();

  return (
    <>
      <ThemedView style={{ flex: 1 }}>
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.taskItem}>
              <TaskCard
                task={item}
                onPress={() => navigation.navigate("TaskDetail", { taskId: item.id })}
                onToggleComplete={() => toggleTaskCompletion(item.id)}
              />
            </View>
          )}
          renderSectionHeader={({ section }) => (
            <ThemedView style={[styles.sectionHeader, { backgroundColor: theme.backgroundRoot }]}>
              <ThemedText type="h4">{section.title}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {section.data.length} {section.data.length === 1 ? "task" : "tasks"}
              </ThemedText>
            </ThemedView>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Feather name="clock" size={48} color={theme.textSecondary} />
              <ThemedText type="h3" style={[styles.emptyTitle, { color: theme.text }]}>
                No upcoming tasks
              </ThemedText>
              <ThemedText type="small" style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
                Plan ahead by adding future tasks
              </ThemedText>
            </View>
          }
          contentContainerStyle={[
            styles.container,
            {
              paddingTop: insets.paddingTop,
              paddingBottom: insets.paddingBottom + 80,
            },
            sections.length === 0 && styles.emptyContainer,
          ]}
          stickySectionHeadersEnabled={false}
        />
      </ThemedView>
      <FloatingActionButton onPress={() => navigation.navigate("TaskForm")} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  emptyContainer: {
    flex: 1,
  },
  sectionHeader: {
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskItem: {
    marginBottom: Spacing.md,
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
});
