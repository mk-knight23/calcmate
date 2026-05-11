import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

type Props<T extends string> = {
  options: Array<{ label: string; value: T }>;
  value: T;
  onChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({ options, value, onChange }: Props<T>) {
  return (
    <View style={styles.wrap}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            style={[styles.option, selected && styles.selected]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    padding: 4,
    gap: 4
  },
  option: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6
  },
  selected: {
    backgroundColor: colors.ink
  },
  label: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: "700"
  },
  selectedLabel: {
    color: colors.surface
  }
});
