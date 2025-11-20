import { Pressable, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { useTheme } from "@/hooks/useTheme";
import { Colors } from "@/constants/theme";

interface TaskCheckboxProps {
  checked: boolean;
  onToggle: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function TaskCheckbox({ checked, onToggle }: TaskCheckboxProps) {
  const { theme } = useTheme();

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: withSpring(checked ? 1 : 1) }],
      backgroundColor: checked ? Colors.light.success : "transparent",
      borderColor: checked ? Colors.light.success : theme.border,
    };
  });

  return (
    <AnimatedPressable
      onPress={onToggle}
      style={[styles.checkbox, animatedStyle]}
    >
      {checked ? (
        <Feather name="check" size={16} color="#FFFFFF" />
      ) : null}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
});
