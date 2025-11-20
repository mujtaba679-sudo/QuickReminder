import { useState } from "react";
import { StyleSheet, View, Pressable, Image, TextInput, Switch } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { CardContainer } from "@/components/CardContainer";
import { useTheme } from "@/hooks/useTheme";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";

const AVATAR_PRESETS = [
  require("@/assets/avatars/geometric.png"),
  require("@/assets/avatars/lineart.png"),
];

export default function ProfileScreen() {
  const { theme, isDark } = useTheme();
  const colorScheme = useColorScheme();
  const [displayName, setDisplayName] = useState("User");
  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <ScreenScrollView>
      <CardContainer style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          {AVATAR_PRESETS.map((avatar, index) => (
            <Pressable
              key={index}
              onPress={() => setSelectedAvatar(index)}
              style={[
                styles.avatarOption,
                selectedAvatar === index && [
                  styles.selectedAvatar,
                  { borderColor: theme.primary },
                ],
              ]}
            >
              <Image source={avatar} style={styles.avatar} />
            </Pressable>
          ))}
          <Pressable
            onPress={() => setSelectedAvatar(2)}
            style={[
              styles.avatarOption,
              selectedAvatar === 2 && [
                styles.selectedAvatar,
                { borderColor: theme.primary },
              ],
              { backgroundColor: Colors.light.primary },
            ]}
          >
            <ThemedText type="h2" style={styles.initialText}>
              {displayName.charAt(0).toUpperCase()}
            </ThemedText>
          </Pressable>
        </View>
        <View style={styles.nameContainer}>
          <TextInput
            value={displayName}
            onChangeText={setDisplayName}
            style={[
              styles.nameInput,
              {
                color: theme.text,
                backgroundColor: theme.backgroundDefault,
              },
            ]}
            placeholder="Your name"
            placeholderTextColor={theme.textSecondary}
            textAlign="center"
          />
        </View>
      </CardContainer>

      <View style={styles.section}>
        <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          NOTIFICATIONS
        </ThemedText>
        <CardContainer>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Feather name="bell" size={20} color={theme.text} />
              <ThemedText type="body">Task Reminders</ThemedText>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: theme.border, true: Colors.light.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </CardContainer>
      </View>

      <View style={styles.section}>
        <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          APPEARANCE
        </ThemedText>
        <CardContainer>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Feather name={isDark ? "moon" : "sun"} size={20} color={theme.text} />
              <ThemedText type="body">
                {isDark ? "Dark Mode" : "Light Mode"}
              </ThemedText>
            </View>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              System
            </ThemedText>
          </View>
        </CardContainer>
      </View>

      <View style={styles.section}>
        <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          ABOUT
        </ThemedText>
        <CardContainer>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Feather name="info" size={20} color={theme.text} />
              <ThemedText type="body">Version</ThemedText>
            </View>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              1.0.0
            </ThemedText>
          </View>
        </CardContainer>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    alignItems: "center",
    paddingVertical: Spacing.xl,
    gap: Spacing.lg,
  },
  avatarContainer: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  avatarOption: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  selectedAvatar: {
    borderWidth: 3,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  initialText: {
    color: "#FFFFFF",
  },
  nameContainer: {
    width: "100%",
  },
  nameInput: {
    fontSize: 20,
    fontWeight: "600",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.sm,
  },
  section: {
    marginTop: Spacing.xl,
    gap: Spacing.sm,
  },
  sectionTitle: {
    paddingHorizontal: Spacing.xs,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.xs,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
});
