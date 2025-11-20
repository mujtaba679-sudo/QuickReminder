import { useState, useLayoutEffect } from "react";
import { StyleSheet, View, TextInput, Pressable, Platform } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp, NativeStackScreenProps } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { CardContainer } from "@/components/CardContainer";
import { useTasks, Priority } from "@/contexts/TaskContext";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";
import type { RootStackParamList } from "@/navigation/RootNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "TaskForm">;

const PRIORITY_OPTIONS: Array<{ value: Priority; label: string; color: string }> = [
  { value: "none", label: "None", color: Colors.light.border },
  { value: "low", label: "Low", color: Colors.light.border },
  { value: "medium", label: "Medium", color: Colors.light.warning },
  { value: "high", label: "High", color: Colors.light.error },
];

export default function TaskFormScreen({ route }: Props) {
  const { theme, isDark } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { addTask, updateTask, getTaskById } = useTasks();
  
  const taskId = route.params?.taskId;
  const existingTask = taskId ? getTaskById(taskId) : undefined;

  const [title, setTitle] = useState(existingTask?.title || "");
  const [description, setDescription] = useState(existingTask?.description || "");
  const [dueDate, setDueDate] = useState(existingTask ? new Date(existingTask.dueDate) : new Date());
  const [dueTime, setDueTime] = useState(existingTask ? new Date(existingTask.dueTime) : new Date());
  const [priority, setPriority] = useState<Priority>(existingTask?.priority || "none");
  const [reminderEnabled, setReminderEnabled] = useState(existingTask?.reminderEnabled || false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const isValid = title.trim().length > 0;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: existingTask ? "Edit Task" : "New Task",
      headerLeft: () => (
        <Pressable onPress={() => navigation.goBack()} style={styles.headerButton}>
          <ThemedText style={{ color: theme.primary }}>Cancel</ThemedText>
        </Pressable>
      ),
      headerRight: () => (
        <Pressable
          onPress={handleSave}
          disabled={!isValid}
          style={styles.headerButton}
        >
          <ThemedText style={{ color: isValid ? theme.primary : theme.textSecondary }}>
            Save
          </ThemedText>
        </Pressable>
      ),
    });
  }, [navigation, isValid, title, description, dueDate, dueTime, priority, reminderEnabled]);

  const handleSave = () => {
    if (!isValid) return;

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      dueDate,
      dueTime,
      priority,
      reminderEnabled,
      reminderOffset: 0,
      completed: existingTask?.completed || false,
    };

    if (existingTask) {
      updateTask(existingTask.id, taskData);
    } else {
      addTask(taskData);
    }
    navigation.goBack();
  };

  const cycleDateForward = () => {
    const newDate = new Date(dueDate);
    newDate.setDate(newDate.getDate() + 1);
    setDueDate(newDate);
  };

  const cycleTimeForward = () => {
    const newTime = new Date(dueTime);
    newTime.setHours(newTime.getHours() + 1);
    setDueTime(newTime);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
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

  return (
    <ScreenKeyboardAwareScrollView>
      <View style={styles.section}>
        <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
          Title *
        </ThemedText>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Task title"
          placeholderTextColor={theme.textSecondary}
          style={[
            styles.input,
            {
              backgroundColor: theme.backgroundDefault,
              color: theme.text,
            },
          ]}
          autoFocus
        />
      </View>

      <View style={styles.section}>
        <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
          Description
        </ThemedText>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Add details..."
          placeholderTextColor={theme.textSecondary}
          style={[
            styles.input,
            styles.textArea,
            {
              backgroundColor: theme.backgroundDefault,
              color: theme.text,
            },
          ]}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      <View style={styles.section}>
        <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
          Due Date
        </ThemedText>
        <Pressable onPress={cycleDateForward}>
          <CardContainer>
            <View style={styles.pickerRow}>
              <Feather name="calendar" size={20} color={theme.text} />
              <ThemedText>{formatDate(dueDate)}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary, marginLeft: "auto" }}>
                Tap to advance
              </ThemedText>
            </View>
          </CardContainer>
        </Pressable>
      </View>

      <View style={styles.section}>
        <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
          Due Time
        </ThemedText>
        <Pressable onPress={cycleTimeForward}>
          <CardContainer>
            <View style={styles.pickerRow}>
              <Feather name="clock" size={20} color={theme.text} />
              <ThemedText>{formatTime(dueTime)}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary, marginLeft: "auto" }}>
                Tap to advance
              </ThemedText>
            </View>
          </CardContainer>
        </Pressable>
      </View>

      <View style={styles.section}>
        <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
          Priority
        </ThemedText>
        <View style={styles.priorityRow}>
          {PRIORITY_OPTIONS.map((option) => (
            <Pressable
              key={option.value}
              onPress={() => setPriority(option.value)}
              style={[
                styles.priorityButton,
                {
                  backgroundColor: priority === option.value ? option.color : theme.backgroundDefault,
                  borderColor: option.color,
                },
              ]}
            >
              <ThemedText
                type="small"
                style={{
                  color: priority === option.value ? "#FFFFFF" : theme.text,
                  fontWeight: priority === option.value ? "600" : "400",
                }}
              >
                {option.label}
              </ThemedText>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Pressable onPress={() => setReminderEnabled(!reminderEnabled)}>
          <CardContainer>
            <View style={styles.pickerRow}>
              <Feather name="bell" size={20} color={theme.text} />
              <ThemedText style={{ flex: 1 }}>Reminder</ThemedText>
              <Feather
                name={reminderEnabled ? "check-square" : "square"}
                size={20}
                color={reminderEnabled ? theme.primary : theme.textSecondary}
              />
            </View>
          </CardContainer>
        </Pressable>
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: Spacing.xl,
  },
  label: {
    marginBottom: Spacing.sm,
    fontWeight: "600",
  },
  input: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  pickerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  priorityRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    alignItems: "center",
  },
  headerButton: {
    padding: Spacing.sm,
  },
});
