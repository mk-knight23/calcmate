import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { CalculatorScreen } from "./src/components/CalculatorScreen";
import { CurrencyConverterScreen } from "./src/components/CurrencyConverterScreen";
import { SegmentedControl } from "./src/components/SegmentedControl";
import { colors } from "./src/theme/colors";

type Mode = "calculator" | "converter";

export default function App() {
  const [mode, setMode] = useState<Mode>("calculator");

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.canvas} />
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.keyboardView}
        >
          <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
            <View style={styles.header}>
              <Text style={styles.title}>CalcMate</Text>
              <Text style={styles.subtitle}>Fast math and offline currency conversion.</Text>
            </View>

            <SegmentedControl
              value={mode}
              onChange={setMode}
              options={[
                { label: "Calculator", value: "calculator" },
                { label: "Currency", value: "converter" }
              ]}
            />

            <View style={styles.content}>
              {mode === "calculator" ? <CalculatorScreen /> : <CurrencyConverterScreen />}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.canvas
  },
  keyboardView: {
    flex: 1
  },
  container: {
    flexGrow: 1,
    padding: 18,
    gap: 16
  },
  header: {
    gap: 4
  },
  title: {
    color: colors.ink,
    fontSize: 34,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 22
  },
  content: {
    flex: 1,
    minHeight: 560
  }
});
